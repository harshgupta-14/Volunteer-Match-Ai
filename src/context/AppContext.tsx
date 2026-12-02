import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  VolunteerProfile, 
  NGO, 
  Opportunity, 
  Application, 
  ScheduleShift, 
  Task, 
  ParticipationRecord, 
  FeedbackReview, 
  Certificate,
  TaskStatus,
  AuthUser
} from '../types';
import { 
  initialVolunteerProfile, 
  initialNGOs, 
  initialOpportunities, 
  initialScheduleShifts, 
  initialTasks, 
  initialParticipationHistory, 
  initialReviews, 
  initialCertificates, 
  initialApplications 
} from '../data/seedData';
import { calculateCompatibilityScore } from '../utils/aiMatcher';
import { apiRequest, getAuthToken, setAuthToken } from '../utils/api';

interface ToastNotification {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Personas & Navigation
  userRole: 'volunteer' | 'ngo';
  setUserRole: (role: 'volunteer' | 'ngo') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedNGOId: string;
  setSelectedNGOId: (id: string) => void;
  
  // Data
  volunteerProfile: VolunteerProfile;
  updateVolunteerProfile: (updates: Partial<VolunteerProfile>) => void;
  ngos: NGO[];
  opportunities: Opportunity[];
  addOpportunity: (opp: Omit<Opportunity, 'id' | 'createdAt' | 'spotsFilled' | 'status'>) => void;
  updateOpportunity: (id: string, updates: Partial<Opportunity>) => void;
  
  applications: Application[];
  applyToOpportunity: (oppId: string, notes: string, shiftId?: string) => boolean;
  updateApplicationStatus: (appId: string, newStatus: Application['status']) => void;

  scheduleShifts: ScheduleShift[];
  checkInToShift: (shiftId: string) => void;
  addShiftToCalendar: (opp: Opportunity, shiftId: string) => void;

  tasks: Task[];
  updateTaskStatus: (taskId: string, newStatus: TaskStatus) => void;
  addTask: (task: Omit<Task, 'id'>) => void;
  deleteTask: (taskId: string) => void;

  participationHistory: ParticipationRecord[];
  logVolunteerHours: (record: Omit<ParticipationRecord, 'id' | 'status'>) => void;
  verifyVolunteerHours: (recordId: string) => void;

  reviews: FeedbackReview[];
  addReview: (review: Omit<FeedbackReview, 'id' | 'date'>) => void;

  certificates: Certificate[];
  generateCertificate: (recordId: string) => Certificate | null;
  selectedCertificate: Certificate | null;
  setSelectedCertificate: (cert: Certificate | null) => void;

  // AI & Modals
  aiAssistantOpen: boolean;
  setAiAssistantOpen: (open: boolean) => void;
  selectedOpportunityForModal: Opportunity | null;
  setSelectedOpportunityForModal: (opp: Opportunity | null) => void;

  // Notifications & Celebrations
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, 'id'>) => void;
  removeToast: (id: string) => void;
  triggerConfettiCelebration: () => void;
  resetToDemoData: () => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  toggleTheme: () => void;

  // Authentication & Backend Status
  currentUser: AuthUser | null;
  backendConnected: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (payload: { name: string; email: string; password: string; role: 'volunteer' | 'ngo' }) => Promise<{ ok: boolean; error?: string }>;
  loginWithDemo: (role: 'volunteer' | 'ngo') => Promise<void>;
  logout: () => Promise<void>;
}

interface StoredAccount extends AuthUser {
  password: string;
}

const DEFAULT_ACCOUNTS: StoredAccount[] = [
  {
    id: initialVolunteerProfile.id,
    name: initialVolunteerProfile.name,
    email: initialVolunteerProfile.email,
    password: 'volunteer123',
    role: 'volunteer',
    avatar: initialVolunteerProfile.avatar,
    lastLoginAt: new Date().toISOString(),
  },
  {
    id: 'ngo-pehchaan-coord',
    name: `${initialNGOs[1]?.name || initialNGOs[0]?.name} Coordinator`,
    email: 'coordinator@pehchaanstreetschool.org',
    password: 'ngo123',
    role: 'ngo',
    avatar: initialNGOs[1]?.logo || initialNGOs[0]?.logo,
    lastLoginAt: new Date().toISOString(),
  },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & Role
  const [userRole, setUserRole] = useState<'volunteer' | 'ngo'>(() => {
    return (localStorage.getItem('vm_role') as 'volunteer' | 'ngo') || 'volunteer';
  });
  const [activeTab, setActiveTab] = useState<string>('opportunities');
  const [selectedNGOId, setSelectedNGOId] = useState<string>(initialNGOs[1]?.id || initialNGOs[0]?.id);
  const [backendConnected, setBackendConnected] = useState<boolean>(false);

  // Data loaded from localStorage or seed
  const [volunteerProfile, setVolunteerProfile] = useState<VolunteerProfile>(() => {
    const saved = localStorage.getItem('vm_volunteer');
    return saved ? JSON.parse(saved) : initialVolunteerProfile;
  });

  const [ngos, setNgos] = useState<NGO[]>(() => {
    const saved = localStorage.getItem('vm_ngos');
    return saved ? JSON.parse(saved) : initialNGOs;
  });

  const [opportunities, setOpportunities] = useState<Opportunity[]>(() => {
    const saved = localStorage.getItem('vm_opportunities');
    return saved ? JSON.parse(saved) : initialOpportunities;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('vm_applications');
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [scheduleShifts, setScheduleShifts] = useState<ScheduleShift[]>(() => {
    const saved = localStorage.getItem('vm_schedule');
    return saved ? JSON.parse(saved) : initialScheduleShifts;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('vm_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [participationHistory, setParticipationHistory] = useState<ParticipationRecord[]>(() => {
    const saved = localStorage.getItem('vm_history');
    return saved ? JSON.parse(saved) : initialParticipationHistory;
  });

  const [reviews, setReviews] = useState<FeedbackReview[]>(() => {
    const saved = localStorage.getItem('vm_reviews');
    return saved ? JSON.parse(saved) : initialReviews;
  });

  const [certificates, setCertificates] = useState<Certificate[]>(() => {
    const saved = localStorage.getItem('vm_certificates');
    return saved ? JSON.parse(saved) : initialCertificates;
  });

  // UI state
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [selectedOpportunityForModal, setSelectedOpportunityForModal] = useState<Opportunity | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('vm_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  // Authentication state
  const [registeredAccounts, setRegisteredAccounts] = useState<StoredAccount[]>(() => {
    const saved = localStorage.getItem('vm_registered_users');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {
        // ignore invalid JSON
      }
    }
    return DEFAULT_ACCOUNTS;
  });

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('vm_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved) as AuthUser;
      } catch {
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    localStorage.setItem('vm_registered_users', JSON.stringify(registeredAccounts));
  }, [registeredAccounts]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vm_auth_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('vm_auth_user');
    }
  }, [currentUser]);

  // Hydrate live state from backend on mount
  useEffect(() => {
    let active = true;
    async function hydrateFromBackend() {
      const bootRes = await apiRequest<{
        volunteerProfile: VolunteerProfile;
        ngos: NGO[];
        opportunities: Opportunity[];
        applications: Application[];
        scheduleShifts: ScheduleShift[];
        tasks: Task[];
        participationHistory: ParticipationRecord[];
        reviews: FeedbackReview[];
        certificates: Certificate[];
      }>('/api/bootstrap');

      if (!active) return;

      if (bootRes.ok && bootRes.data) {
        setBackendConnected(true);
        setVolunteerProfile(bootRes.data.volunteerProfile);
        setNgos(bootRes.data.ngos);
        setOpportunities(bootRes.data.opportunities);
        setApplications(bootRes.data.applications);
        setScheduleShifts(bootRes.data.scheduleShifts);
        setTasks(bootRes.data.tasks);
        setParticipationHistory(bootRes.data.participationHistory);
        setReviews(bootRes.data.reviews);
        setCertificates(bootRes.data.certificates);

        if (getAuthToken()) {
          const meRes = await apiRequest<{ user: AuthUser }>('/api/auth/me');
          if (!active) return;
          if (meRes.ok && meRes.data?.user) {
            setCurrentUser(meRes.data.user);
            setUserRole(meRes.data.user.role);
          } else if (meRes.status === 401) {
            setAuthToken(null);
            setCurrentUser(null);
          }
        }
      } else {
        setBackendConnected(false);
      }
    }

    void hydrateFromBackend();
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('vm_theme', theme);
  }, [theme]);

  // Synchronize storage
  useEffect(() => {
    localStorage.setItem('vm_role', userRole);
  }, [userRole]);

  useEffect(() => {
    localStorage.setItem('vm_volunteer', JSON.stringify(volunteerProfile));
  }, [volunteerProfile]);

  useEffect(() => {
    localStorage.setItem('vm_opportunities', JSON.stringify(opportunities));
  }, [opportunities]);

  useEffect(() => {
    localStorage.setItem('vm_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('vm_schedule', JSON.stringify(scheduleShifts));
  }, [scheduleShifts]);

  useEffect(() => {
    localStorage.setItem('vm_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('vm_history', JSON.stringify(participationHistory));
  }, [participationHistory]);

  useEffect(() => {
    localStorage.setItem('vm_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('vm_certificates', JSON.stringify(certificates));
  }, [certificates]);

  // Toast Helper
  const addToast = (toast: Omit<ToastNotification, 'id'>) => {
    const id = Date.now().toString();
    const newToast = { ...toast, id };
    setToasts(prev => [...prev, newToast]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const triggerConfettiCelebration = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#fbcfe8', '#ec4899', '#fda4af', '#ffffff']
      });
    } catch {
      // fallback
    }
  };

  const updateVolunteerProfile = (updates: Partial<VolunteerProfile>) => {
    setVolunteerProfile(prev => {
      const updated = { ...prev, ...updates };
      return updated;
    });
    void apiRequest('/api/profile', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
    addToast({
      type: 'success',
      title: 'Profile Updated',
      message: 'AI compatibility scores recalculated across all community opportunities!'
    });
  };

  const addOpportunity = (newOppData: Omit<Opportunity, 'id' | 'createdAt' | 'spotsFilled' | 'status'>) => {
    const newOpp: Opportunity = {
      ...newOppData,
      id: `opp-${Date.now()}`,
      spotsFilled: 0,
      status: 'open',
      createdAt: new Date().toISOString().split('T')[0]
    };
    setOpportunities(prev => [newOpp, ...prev]);
    void apiRequest('/api/opportunities', {
      method: 'POST',
      body: JSON.stringify(newOpp),
    });
    addToast({
      type: 'success',
      title: 'Opportunity Published',
      message: `"${newOpp.title}" is now open for AI volunteer matching!`
    });
    triggerConfettiCelebration();
  };

  const updateOpportunity = (id: string, updates: Partial<Opportunity>) => {
    setOpportunities(prev => prev.map(o => o.id === id ? { ...o, ...updates } : o));
    void apiRequest(`/api/opportunities/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
  };

  const applyToOpportunity = (oppId: string, notes: string, shiftId?: string): boolean => {
    const opp = opportunities.find(o => o.id === oppId);
    if (!opp) return false;

    // Check if already applied
    const existing = applications.find(a => a.opportunityId === oppId && a.volunteerId === volunteerProfile.id);
    if (existing) {
      addToast({
        type: 'warning',
        title: 'Already Applied',
        message: 'You have already submitted an application for this opportunity.'
      });
      return false;
    }

    const breakdown = calculateCompatibilityScore(volunteerProfile, opp);
    const newApplication: Application = {
      id: `app-${Date.now()}`,
      opportunityId: opp.id,
      opportunityTitle: opp.title,
      volunteerId: volunteerProfile.id,
      volunteerName: volunteerProfile.name,
      volunteerAvatar: volunteerProfile.avatar,
      volunteerEmail: volunteerProfile.email,
      volunteerExperience: volunteerProfile.experienceLevel,
      appliedAt: new Date().toISOString().split('T')[0],
      status: 'accepted', // Auto-accepted for immediate interactive demo experience
      notes: notes || 'Enthusiastic to contribute and support your community mission!',
      matchScore: breakdown.overallScore,
      matchBreakdown: breakdown,
      assignedShiftId: shiftId || (opp.shifts[0]?.id)
    };

    setApplications(prev => [newApplication, ...prev]);

    // Update spots count
    setOpportunities(prev => prev.map(o => {
      if (o.id === oppId) {
        return { ...o, spotsFilled: Math.min(o.spotsTotal, o.spotsFilled + 1) };
      }
      return o;
    }));

    // If shift chosen, automatically add to volunteer schedule!
    const targetShift = opp.shifts.find(s => s.id === (shiftId || opp.shifts[0]?.id)) || opp.shifts[0];
    let newShift: ScheduleShift | undefined;
    if (targetShift) {
      newShift = {
        id: `sched-${Date.now()}`,
        opportunityId: opp.id,
        opportunityTitle: opp.title,
        ngoName: opp.ngoName,
        ngoLogo: opp.ngoLogo,
        date: targetShift.date,
        dayOfWeek: targetShift.dayOfWeek,
        startTime: targetShift.startTime,
        endTime: targetShift.endTime,
        location: opp.address || opp.location,
        locationType: opp.locationType,
        status: 'upcoming',
        supervisorNotes: targetShift.notes || `Coordinate with ${opp.ngoName} project manager.`
      };
      setScheduleShifts(prev => [newShift as ScheduleShift, ...prev]);
    }

    void apiRequest('/api/applications', {
      method: 'POST',
      body: JSON.stringify({ application: newApplication, newShift }),
    });

    // Add a corresponding task
    const newTask: Task = {
      id: `task-${Date.now()}`,
      opportunityId: opp.id,
      opportunityTitle: opp.title,
      title: `Attend volunteer onboarding & brief for ${opp.title}`,
      description: `Review prerequisites and check in with ${opp.ngoName} coordinator.`,
      assignedToVolunteerId: volunteerProfile.id,
      assignedToVolunteerName: volunteerProfile.name,
      assignedToVolunteerAvatar: volunteerProfile.avatar,
      status: 'todo',
      priority: 'high',
      dueDate: opp.dateRange.start,
      commentsCount: 0
    };
    setTasks(prev => [newTask, ...prev]);
    void apiRequest('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(newTask),
    });

    triggerConfettiCelebration();
    addToast({
      type: 'success',
      title: 'Application Accepted! (AI Match: ' + breakdown.overallScore + '%)',
      message: `You're confirmed for "${opp.title}". Shift added to your schedule!`
    });

    return true;
  };

  const updateApplicationStatus = (appId: string, newStatus: Application['status']) => {
    setApplications(prev => prev.map(a => a.id === appId ? { ...a, status: newStatus } : a));
    void apiRequest(`/api/applications/${appId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    addToast({
      type: 'info',
      title: 'Application Updated',
      message: `Application marked as ${newStatus}.`
    });
  };

  const checkInToShift = (shiftId: string) => {
    const shift = scheduleShifts.find(s => s.id === shiftId);
    if (!shift) return;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    void apiRequest('/api/schedule/checkin', {
      method: 'POST',
      body: JSON.stringify({ shiftId }),
    });
    
    // Mark checked in or complete
    if (shift.status === 'upcoming') {
      setScheduleShifts(prev => prev.map(s => {
        if (s.id === shiftId) {
          return {
            ...s,
            status: 'checked-in',
            checkInTime: timeStr
          };
        }
        return s;
      }));
      addToast({
        type: 'success',
        title: 'Checked In Successfully!',
        message: `Welcome to ${shift.opportunityTitle} at ${timeStr}. Service hours are now tracking.`
      });
    } else if (shift.status === 'checked-in') {
      // Complete and log hours
      const loggedHours = 3.5;
      setScheduleShifts(prev => prev.map(s => {
        if (s.id === shiftId) {
          return {
            ...s,
            status: 'completed',
            checkOutTime: timeStr,
            loggedHours
          };
        }
        return s;
      }));

      // Log into participation history
      const newHistory: ParticipationRecord = {
        id: `hist-${Date.now()}`,
        opportunityId: shift.opportunityId,
        opportunityTitle: shift.opportunityTitle,
        ngoName: shift.ngoName,
        ngoCategory: 'Community Impact',
        completedDate: shift.date,
        hoursLogged: loggedHours,
        status: 'verified',
        role: 'Active Volunteer',
        impactMetric: `Dedicated ${loggedHours} hours of direct community service`,
        supervisorName: 'NGO Operations Supervisor',
        certificateId: `cert-${Date.now().toString().slice(-4)}`
      };
      setParticipationHistory(prev => [newHistory, ...prev]);

      // Update volunteer total verified hours
      setVolunteerProfile(prev => ({
        ...prev,
        verifiedHours: Number((prev.verifiedHours + loggedHours).toFixed(1)),
        completedProjectsCount: prev.completedProjectsCount + 1
      }));

      triggerConfettiCelebration();
      addToast({
        type: 'success',
        title: 'Shift Completed & Hours Verified! 🎉',
        message: `Logged ${loggedHours} verified hours for ${shift.ngoName}. Added to your Service Passport!`
      });
    }
  };

  const addShiftToCalendar = (opp: Opportunity, shiftId: string) => {
    const targetShift = opp.shifts.find(s => s.id === shiftId) || opp.shifts[0];
    if (!targetShift) return;

    // Check if already in schedule
    const exists = scheduleShifts.some(s => s.opportunityId === opp.id && s.date === targetShift.date);
    if (exists) {
      addToast({
        type: 'warning',
        title: 'Shift Already Scheduled',
        message: 'This shift is already present in your active calendar.'
      });
      return;
    }

    const newShift: ScheduleShift = {
      id: `sched-${Date.now()}`,
      opportunityId: opp.id,
      opportunityTitle: opp.title,
      ngoName: opp.ngoName,
      ngoLogo: opp.ngoLogo,
      date: targetShift.date,
      dayOfWeek: targetShift.dayOfWeek,
      startTime: targetShift.startTime,
      endTime: targetShift.endTime,
      location: opp.address || opp.location,
      locationType: opp.locationType,
      status: 'upcoming',
      supervisorNotes: targetShift.notes
    };
    setScheduleShifts(prev => [newShift, ...prev]);
    void apiRequest('/api/schedule', {
      method: 'POST',
      body: JSON.stringify(newShift),
    });
    addToast({
      type: 'success',
      title: 'Shift Added to Calendar',
      message: `${targetShift.dayOfWeek} (${targetShift.startTime} - ${targetShift.endTime}) added!`
    });
  };

  const updateTaskStatus = (taskId: string, newStatus: TaskStatus) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: newStatus } : t));
    void apiRequest(`/api/tasks/${taskId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus }),
    });
    if (newStatus === 'done') {
      triggerConfettiCelebration();
      addToast({
        type: 'success',
        title: 'Task Completed! 🚀',
        message: 'Great job completing your volunteer assignment milestone.'
      });
    }
  };

  const addTask = (taskData: Omit<Task, 'id'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`
    };
    setTasks(prev => [newTask, ...prev]);
    void apiRequest('/api/tasks', {
      method: 'POST',
      body: JSON.stringify(newTask),
    });
    addToast({
      type: 'success',
      title: 'Task Created',
      message: `"${newTask.title}" added to project board.`
    });
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    void apiRequest(`/api/tasks/${taskId}`, { method: 'DELETE' });
    addToast({
      type: 'info',
      title: 'Task Removed',
      message: 'Task was deleted from the board.'
    });
  };

  const logVolunteerHours = (recordData: Omit<ParticipationRecord, 'id' | 'status'>) => {
    const newRecord: ParticipationRecord = {
      ...recordData,
      id: `hist-${Date.now()}`,
      status: 'verified',
      certificateId: `cert-${Date.now().toString().slice(-4)}`
    };
    setParticipationHistory(prev => [newRecord, ...prev]);
    setVolunteerProfile(prev => ({
      ...prev,
      verifiedHours: Number((prev.verifiedHours + recordData.hoursLogged).toFixed(1)),
      completedProjectsCount: prev.completedProjectsCount + 1
    }));
    void apiRequest('/api/participation', {
      method: 'POST',
      body: JSON.stringify(newRecord),
    });
    triggerConfettiCelebration();
    addToast({
      type: 'success',
      title: 'Hours Logged & Verified! 🌟',
      message: `Added ${recordData.hoursLogged} hours for ${recordData.opportunityTitle}.`
    });
  };

  const verifyVolunteerHours = (recordId: string) => {
    setParticipationHistory(prev => prev.map(r => r.id === recordId ? { ...r, status: 'verified' } : r));
    void apiRequest(`/api/participation/${recordId}/verify`, { method: 'PATCH' });
    addToast({
      type: 'success',
      title: 'Hours Confirmed by Coordinator',
      message: 'Volunteer service record has been marked officially verified.'
    });
  };

  const addReview = (reviewData: Omit<FeedbackReview, 'id' | 'date'>) => {
    const newRev: FeedbackReview = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews(prev => [newRev, ...prev]);
    void apiRequest('/api/reviews', {
      method: 'POST',
      body: JSON.stringify(newRev),
    });
    triggerConfettiCelebration();
    addToast({
      type: 'success',
      title: 'Review & Feedback Submitted',
      message: 'Thank you for rating your community service experience!'
    });
  };

  const generateCertificate = (recordId: string): Certificate | null => {
    const record = participationHistory.find(r => r.id === recordId);
    if (!record) return null;

    const cert: Certificate = {
      id: `cert-${record.id}`,
      verificationCode: `VM-VERIFIED-${Math.floor(100000 + Math.random() * 900000)}`,
      volunteerName: volunteerProfile.name,
      volunteerEmail: volunteerProfile.email,
      ngoName: record.ngoName,
      opportunityTitle: record.opportunityTitle,
      category: record.ngoCategory,
      hoursCompleted: record.hoursLogged,
      issueDate: new Date().toISOString().split('T')[0],
      completionDate: record.completedDate,
      signatoryName: record.supervisorName || 'Executive Director of Impact',
      signatoryTitle: 'Official Community Service Certifier'
    };

    setCertificates(prev => [cert, ...prev.filter(c => c.id !== cert.id)]);
    setSelectedCertificate(cert);
    void apiRequest('/api/certificates', {
      method: 'POST',
      body: JSON.stringify(cert),
    });
    return cert;
  };

  const applySignedInSession = (user: AuthUser) => {
    setCurrentUser(user);
    setUserRole(user.role);
    if (user.role === 'ngo') {
      setActiveTab('ngo-hub');
    } else {
      setActiveTab('opportunities');
      setVolunteerProfile(prev => ({
        ...prev,
        name: user.name,
        email: user.email,
        avatar: user.avatar || prev.avatar,
      }));
    }
  };

  const login = async (email: string, password: string): Promise<{ ok: boolean; error?: string }> => {
    const res = await apiRequest<{ token: string; user: AuthUser }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });

    if (res.ok && res.data) {
      setBackendConnected(true);
      setAuthToken(res.data.token);
      applySignedInSession(res.data.user);
      addToast({
        type: 'success',
        title: `Welcome back, ${res.data.user.name}!`,
        message: `Signed in via backend as ${res.data.user.role === 'ngo' ? 'NGO Coordinator' : 'Volunteer'}.`
      });
      return { ok: true };
    }

    if (!res.networkError) {
      return { ok: false, error: res.error || 'Invalid email or password.' };
    }

    // Fallback when static site runs without backend
    const normalizedEmail = email.trim().toLowerCase();
    const match = registeredAccounts.find(
      acc => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    );

    if (!match) {
      return { ok: false, error: 'Invalid email or password. Try the demo credentials or create a new account.' };
    }

    const sessionUser: AuthUser = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role,
      avatar: match.avatar,
      lastLoginAt: new Date().toISOString(),
    };

    applySignedInSession(sessionUser);
    addToast({
      type: 'success',
      title: `Welcome back, ${sessionUser.name}!`,
      message: `Signed in as ${sessionUser.role === 'ngo' ? 'NGO Coordinator' : 'Volunteer'}.`
    });
    return { ok: true };
  };

  const register = async (payload: {
    name: string;
    email: string;
    password: string;
    role: 'volunteer' | 'ngo';
  }): Promise<{ ok: boolean; error?: string }> => {
    const res = await apiRequest<{ token: string; user: AuthUser }>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });

    if (res.ok && res.data) {
      setBackendConnected(true);
      setAuthToken(res.data.token);
      applySignedInSession(res.data.user);
      triggerConfettiCelebration();
      addToast({
        type: 'success',
        title: 'Account Created & Signed In!',
        message: `Welcome to VolunteerMatch AI, ${res.data.user.name}.`
      });
      return { ok: true };
    }

    if (!res.networkError) {
      return { ok: false, error: res.error || 'Could not create account.' };
    }

    const trimmedName = payload.name.trim();
    const normalizedEmail = payload.email.trim().toLowerCase();

    if (!trimmedName) {
      return { ok: false, error: 'Please enter your full name.' };
    }
    if (!normalizedEmail.includes('@')) {
      return { ok: false, error: 'Please enter a valid email address.' };
    }
    if (payload.password.length < 6) {
      return { ok: false, error: 'Password must be at least 6 characters.' };
    }
    if (registeredAccounts.some(acc => acc.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in instead.' };
    }

    const newAccount: StoredAccount = {
      id: `user-${Date.now()}`,
      name: trimmedName,
      email: normalizedEmail,
      password: payload.password,
      role: payload.role,
      avatar:
        payload.role === 'ngo'
          ? initialNGOs[0]?.logo
          : initialVolunteerProfile.avatar,
      lastLoginAt: new Date().toISOString(),
    };

    setRegisteredAccounts(prev => [newAccount, ...prev]);

    const { password: _pwd, ...sessionUser } = newAccount;
    void _pwd;
    applySignedInSession(sessionUser);
    triggerConfettiCelebration();
    addToast({
      type: 'success',
      title: 'Account Created & Signed In!',
      message: `Welcome to VolunteerMatch AI, ${trimmedName}.`
    });
    return { ok: true };
  };

  const loginWithDemo = async (role: 'volunteer' | 'ngo') => {
    const res = await apiRequest<{ token: string; user: AuthUser }>('/api/auth/demo', {
      method: 'POST',
      body: JSON.stringify({ role }),
    });

    if (res.ok && res.data) {
      setBackendConnected(true);
      setAuthToken(res.data.token);
      applySignedInSession(res.data.user);
      addToast({
        type: 'success',
        title: `Signed in as ${res.data.user.name}`,
        message: `Live ${role === 'ngo' ? 'NGO Coordinator' : 'Volunteer'} session active.`
      });
      return;
    }

    const account = registeredAccounts.find(acc => acc.role === role) || DEFAULT_ACCOUNTS[role === 'ngo' ? 1 : 0];
    const sessionUser: AuthUser = {
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      avatar: account.avatar,
      lastLoginAt: new Date().toISOString(),
    };
    applySignedInSession(sessionUser);
    addToast({
      type: 'success',
      title: `Signed in as ${sessionUser.name}`,
      message: `Live ${role === 'ngo' ? 'NGO Coordinator' : 'Volunteer'} session active.`
    });
  };

  const logout = async () => {
    await apiRequest('/api/auth/logout', { method: 'POST' });
    setAuthToken(null);
    setCurrentUser(null);
    setAiAssistantOpen(false);
    addToast({
      type: 'info',
      title: 'Signed Out',
      message: 'You have been securely logged out.'
    });
  };

  const resetToDemoData = () => {
    localStorage.clear();
    localStorage.setItem('vm_theme', theme);
    localStorage.setItem('vm_registered_users', JSON.stringify(registeredAccounts));
    if (currentUser) {
      localStorage.setItem('vm_auth_user', JSON.stringify(currentUser));
    }
    void apiRequest('/api/reset', { method: 'POST' });
    setVolunteerProfile(initialVolunteerProfile);
    setOpportunities(initialOpportunities);
    setApplications(initialApplications);
    setScheduleShifts(initialScheduleShifts);
    setTasks(initialTasks);
    setParticipationHistory(initialParticipationHistory);
    setReviews(initialReviews);
    setCertificates(initialCertificates);
    setUserRole('volunteer');
    addToast({
      type: 'info',
      title: 'Demo Data Reset',
      message: 'Restored fresh mock database and AI scoring scenarios.'
    });
  };

  return (
    <AppContext.Provider
      value={{
        userRole,
        setUserRole,
        activeTab,
        setActiveTab,
        selectedNGOId,
        setSelectedNGOId,
        volunteerProfile,
        updateVolunteerProfile,
        ngos,
        opportunities,
        addOpportunity,
        updateOpportunity,
        applications,
        applyToOpportunity,
        updateApplicationStatus,
        scheduleShifts,
        checkInToShift,
        addShiftToCalendar,
        tasks,
        updateTaskStatus,
        addTask,
        deleteTask,
        participationHistory,
        logVolunteerHours,
        verifyVolunteerHours,
        reviews,
        addReview,
        certificates,
        generateCertificate,
        selectedCertificate,
        setSelectedCertificate,
        aiAssistantOpen,
        setAiAssistantOpen,
        selectedOpportunityForModal,
        setSelectedOpportunityForModal,
        toasts,
        addToast,
        removeToast,
        triggerConfettiCelebration,
        resetToDemoData,
        theme,
        setTheme,
        toggleTheme,
        currentUser,
        backendConnected,
        login,
        register,
        loginWithDemo,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
