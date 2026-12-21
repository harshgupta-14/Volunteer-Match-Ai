import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import { ensureDb, readDb, writeDb, resetDbData } from './db.mjs';
import { hashPassword, verifyPassword, signToken, verifyToken } from './auth.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '..', 'dist');
const PORT = Number(process.env.PORT || 4000);
const revokedTokens = new Set();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
};

function tryServeStatic(req, res, pathname) {
  if (req.method !== 'GET' || pathname.startsWith('/api/')) return false;
  if (!fs.existsSync(DIST_DIR)) return false;

  const safeRel = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
  let targetPath = path.resolve(DIST_DIR, safeRel);
  if (!targetPath.startsWith(DIST_DIR)) return false;

  if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
    targetPath = path.join(DIST_DIR, 'index.html');
  }
  if (!fs.existsSync(targetPath)) return false;

  const ext = path.extname(targetPath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
  });
  fs.createReadStream(targetPath).pipe(res);
  return true;
}

ensureDb();

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(body);
}

function sanitizeUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    lastLoginAt: user.lastLoginAt,
  };
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 2 * 1024 * 1024) {
        reject(new Error('Request body too large'));
      }
    });
    req.on('end', () => {
      if (!data.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(data));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function getBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return auth.slice(7).trim();
}

function getAuthUser(req) {
  const token = getBearerToken(req);
  if (!token || revokedTokens.has(token)) return null;
  const decoded = verifyToken(token);
  if (!decoded?.sub) return null;
  const db = readDb();
  const user = db.users.find(u => u.id === decoded.sub);
  return user ? sanitizeUser(user) : null;
}

function getPublicState(db) {
  return {
    volunteerProfile: db.volunteerProfile,
    ngos: db.ngos,
    opportunities: db.opportunities,
    applications: db.applications,
    scheduleShifts: db.scheduleShifts,
    tasks: db.tasks,
    participationHistory: db.participationHistory,
    reviews: db.reviews,
    certificates: db.certificates,
  };
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PATCH, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    // Health check
    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, {
        ok: true,
        service: 'VolunteerMatch AI Backend',
        timestamp: new Date().toISOString(),
      });
      return;
    }

    // Auth: Register
    if (req.method === 'POST' && pathname === '/api/auth/register') {
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const role = body.role === 'ngo' ? 'ngo' : 'volunteer';

      if (!name) {
        sendJson(res, 400, { error: 'Please enter your full name.' });
        return;
      }
      if (!email.includes('@')) {
        sendJson(res, 400, { error: 'Please enter a valid email address.' });
        return;
      }
      if (password.length < 6) {
        sendJson(res, 400, { error: 'Password must be at least 6 characters.' });
        return;
      }

      const db = readDb();
      if (db.users.some(u => u.email.toLowerCase() === email)) {
        sendJson(res, 409, { error: 'An account with this email already exists. Please sign in instead.' });
        return;
      }

      const newUser = {
        id: `user-${Date.now()}`,
        name,
        email,
        passwordHash: hashPassword(password),
        role,
        avatar: role === 'ngo' ? db.ngos[0]?.logo : db.volunteerProfile.avatar,
        lastLoginAt: new Date().toISOString(),
      };

      db.users.unshift(newUser);
      if (role === 'volunteer') {
        db.volunteerProfile = {
          ...db.volunteerProfile,
          name,
          email,
        };
      }
      writeDb(db);

      const token = signToken({ sub: newUser.id, email: newUser.email, role: newUser.role });
      sendJson(res, 201, { token, user: sanitizeUser(newUser) });
      return;
    }

    // Auth: Login
    if (req.method === 'POST' && pathname === '/api/auth/login') {
      const body = await readBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');

      const db = readDb();
      const user = db.users.find(u => u.email.toLowerCase() === email);
      if (!user || !verifyPassword(password, user.passwordHash)) {
        sendJson(res, 401, {
          error: 'Invalid email or password. Try the demo credentials or create a new account.',
        });
        return;
      }

      user.lastLoginAt = new Date().toISOString();
      if (user.role === 'volunteer') {
        db.volunteerProfile = {
          ...db.volunteerProfile,
          name: user.name,
          email: user.email,
        };
      }
      writeDb(db);

      const token = signToken({ sub: user.id, email: user.email, role: user.role });
      sendJson(res, 200, { token, user: sanitizeUser(user) });
      return;
    }

    // Auth: 1-Click Demo Login
    if (req.method === 'POST' && pathname === '/api/auth/demo') {
      const body = await readBody(req);
      const role = body.role === 'ngo' ? 'ngo' : 'volunteer';
      const db = readDb();
      const user = db.users.find(u => u.role === role) || db.users[0];
      if (!user) {
        sendJson(res, 404, { error: 'No demo user available.' });
        return;
      }

      user.lastLoginAt = new Date().toISOString();
      if (user.role === 'volunteer') {
        db.volunteerProfile = {
          ...db.volunteerProfile,
          name: user.name,
          email: user.email,
        };
      }
      writeDb(db);

      const token = signToken({ sub: user.id, email: user.email, role: user.role });
      sendJson(res, 200, { token, user: sanitizeUser(user) });
      return;
    }

    // Auth: Current Session User
    if (req.method === 'GET' && pathname === '/api/auth/me') {
      const user = getAuthUser(req);
      if (!user) {
        sendJson(res, 401, { error: 'Unauthorized' });
        return;
      }
      sendJson(res, 200, { user });
      return;
    }

    // Auth: Logout
    if (req.method === 'POST' && pathname === '/api/auth/logout') {
      const token = getBearerToken(req);
      if (token) revokedTokens.add(token);
      sendJson(res, 200, { ok: true });
      return;
    }

    // Bootstrap all data
    if (req.method === 'GET' && pathname === '/api/bootstrap') {
      const db = readDb();
      sendJson(res, 200, getPublicState(db));
      return;
    }

    // Reset demo data
    if (req.method === 'POST' && pathname === '/api/reset') {
      const fresh = resetDbData();
      sendJson(res, 200, getPublicState(fresh));
      return;
    }

    // Update volunteer profile
    if (req.method === 'PATCH' && pathname === '/api/profile') {
      const updates = await readBody(req);
      const db = readDb();
      db.volunteerProfile = { ...db.volunteerProfile, ...updates };
      writeDb(db);
      sendJson(res, 200, { volunteerProfile: db.volunteerProfile });
      return;
    }

    // Opportunities: List / Create
    if (req.method === 'GET' && pathname === '/api/opportunities') {
      const db = readDb();
      sendJson(res, 200, { opportunities: db.opportunities });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/opportunities') {
      const oppInput = await readBody(req);
      const db = readDb();
      const newOpp = {
        ...oppInput,
        id: oppInput.id || `opp-${Date.now()}`,
        spotsFilled: 0,
        status: 'open',
        createdAt: new Date().toISOString().split('T')[0],
      };
      db.opportunities.unshift(newOpp);
      writeDb(db);
      sendJson(res, 201, { opportunity: newOpp });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/opportunities/')) {
      const oppId = pathname.split('/').pop();
      const updates = await readBody(req);
      const db = readDb();
      db.opportunities = db.opportunities.map(o => (o.id === oppId ? { ...o, ...updates } : o));
      writeDb(db);
      const updated = db.opportunities.find(o => o.id === oppId);
      sendJson(res, 200, { opportunity: updated });
      return;
    }

    // Applications: Apply
    if (req.method === 'POST' && pathname === '/api/applications') {
      const body = await readBody(req);
      const { application, newShift } = body;
      const db = readDb();

      const exists = db.applications.some(
        a => a.opportunityId === application.opportunityId && a.volunteerId === application.volunteerId
      );
      if (exists) {
        sendJson(res, 409, { error: 'Already applied to this opportunity.' });
        return;
      }

      db.applications.unshift(application);
      db.opportunities = db.opportunities.map(o => {
        if (o.id !== application.opportunityId) return o;
        return {
          ...o,
          spotsFilled: Math.min(o.spotsTotal, o.spotsFilled + 1),
          shifts: o.shifts.map(s =>
            s.id === application.assignedShiftId
              ? { ...s, enrolled: Math.min(s.capacity, s.enrolled + 1) }
              : s
          ),
        };
      });

      if (newShift) {
        db.scheduleShifts.unshift(newShift);
      }

      writeDb(db);
      sendJson(res, 201, {
        application,
        opportunities: db.opportunities,
        scheduleShifts: db.scheduleShifts,
      });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/applications/')) {
      const appId = pathname.split('/').pop();
      const { status } = await readBody(req);
      const db = readDb();
      db.applications = db.applications.map(a => (a.id === appId ? { ...a, status } : a));
      writeDb(db);
      sendJson(res, 200, { applications: db.applications });
      return;
    }

    // Schedule Shifts: Add & Check-in
    if (req.method === 'POST' && pathname === '/api/schedule') {
      const shift = await readBody(req);
      const db = readDb();
      db.scheduleShifts.unshift(shift);
      writeDb(db);
      sendJson(res, 201, { shift, scheduleShifts: db.scheduleShifts });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/schedule/checkin') {
      const { shiftId } = await readBody(req);
      const db = readDb();
      const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      let newRecord = null;

      db.scheduleShifts = db.scheduleShifts.map(s => {
        if (s.id !== shiftId) return s;
        if (s.status === 'upcoming') {
          return { ...s, status: 'checked-in', checkInTime: nowTime };
        }
        if (s.status === 'checked-in') {
          const hours = 3.5;
          newRecord = {
            id: `hist-${Date.now()}`,
            opportunityId: s.opportunityId,
            opportunityTitle: s.opportunityTitle,
            ngoName: s.ngoName,
            ngoCategory: 'Community Impact',
            completedDate: s.date,
            hoursLogged: hours,
            status: 'verified',
            role: 'Verified Shift Volunteer',
            impactMetric: 'Verified shift attendance & active community service',
            supervisorName: 'Authorized NGO Coordinator',
          };
          db.participationHistory.unshift(newRecord);
          db.volunteerProfile = {
            ...db.volunteerProfile,
            verifiedHours: db.volunteerProfile.verifiedHours + hours,
            completedProjectsCount: db.volunteerProfile.completedProjectsCount + 1,
          };
          return { ...s, status: 'completed', checkOutTime: nowTime, loggedHours: hours };
        }
        return s;
      });

      writeDb(db);
      sendJson(res, 200, {
        scheduleShifts: db.scheduleShifts,
        participationHistory: db.participationHistory,
        volunteerProfile: db.volunteerProfile,
        newRecord,
      });
      return;
    }

    // Tasks: Create, Update Status, Delete
    if (req.method === 'POST' && pathname === '/api/tasks') {
      const taskInput = await readBody(req);
      const db = readDb();
      const newTask = {
        ...taskInput,
        id: taskInput.id || `task-${Date.now()}`,
      };
      db.tasks.unshift(newTask);
      writeDb(db);
      sendJson(res, 201, { task: newTask, tasks: db.tasks });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/tasks/')) {
      const taskId = pathname.split('/').pop();
      const { status } = await readBody(req);
      const db = readDb();
      db.tasks = db.tasks.map(t => (t.id === taskId ? { ...t, status } : t));
      writeDb(db);
      sendJson(res, 200, { tasks: db.tasks });
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/tasks/')) {
      const taskId = pathname.split('/').pop();
      const db = readDb();
      db.tasks = db.tasks.filter(t => t.id !== taskId);
      writeDb(db);
      sendJson(res, 200, { tasks: db.tasks });
      return;
    }

    // Participation Hours & Verification
    if (req.method === 'POST' && pathname === '/api/participation') {
      const recordInput = await readBody(req);
      const db = readDb();
      const newRecord = {
        ...recordInput,
        id: recordInput.id || `hist-${Date.now()}`,
        status: 'verified',
      };
      db.participationHistory.unshift(newRecord);
      db.volunteerProfile = {
        ...db.volunteerProfile,
        verifiedHours: db.volunteerProfile.verifiedHours + Number(newRecord.hoursLogged || 0),
        completedProjectsCount: db.volunteerProfile.completedProjectsCount + 1,
      };
      writeDb(db);
      sendJson(res, 201, {
        record: newRecord,
        participationHistory: db.participationHistory,
        volunteerProfile: db.volunteerProfile,
      });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/participation/') && pathname.endsWith('/verify')) {
      const parts = pathname.split('/');
      const recordId = parts[3];
      const db = readDb();
      db.participationHistory = db.participationHistory.map(r =>
        r.id === recordId ? { ...r, status: 'verified' } : r
      );
      writeDb(db);
      sendJson(res, 200, { participationHistory: db.participationHistory });
      return;
    }

    // Certificates
    if (req.method === 'POST' && pathname === '/api/certificates') {
      const certInput = await readBody(req);
      const db = readDb();
      const cert = certInput;
      db.certificates = [cert, ...db.certificates.filter(c => c.id !== cert.id)];
      writeDb(db);
      sendJson(res, 201, { certificate: cert, certificates: db.certificates });
      return;
    }

    // Reviews
    if (req.method === 'POST' && pathname === '/api/reviews') {
      const reviewInput = await readBody(req);
      const db = readDb();
      const newReview = {
        ...reviewInput,
        id: reviewInput.id || `rev-${Date.now()}`,
        date: reviewInput.date || new Date().toISOString().split('T')[0],
      };
      db.reviews.unshift(newReview);
      writeDb(db);
      sendJson(res, 201, { review: newReview, reviews: db.reviews });
      return;
    }

    if (tryServeStatic(req, res, pathname)) {
      return;
    }

    sendJson(res, 404, { error: `Route not found: ${req.method} ${pathname}` });
  } catch (err) {
    sendJson(res, 500, { error: err instanceof Error ? err.message : 'Internal Server Error' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`VolunteerMatch AI Backend listening on http://localhost:${PORT}`);
});
