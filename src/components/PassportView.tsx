import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Plus,
  Star,
  Printer,
  QrCode
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ParticipationRecord, Certificate } from '../types';

export const PassportView: React.FC = () => {
  const {
    volunteerProfile,
    participationHistory,
    generateCertificate,
    logVolunteerHours,
    selectedCertificate,
    setSelectedCertificate
  } = useApp();

  const [isLogHoursOpen, setIsLogHoursOpen] = useState(false);
  const [logOppTitle, setLogOppTitle] = useState('');
  const [logNgoName, setLogNgoName] = useState('GreenEarth Alliance');
  const [logHours, setLogHours] = useState(4);
  const [logDate, setLogDate] = useState('2026-11-15');
  const [logRole, setLogRole] = useState('Community Assistant');
  const [logImpact, setLogImpact] = useState('Assisted local community outreach');

  const handleLogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logOppTitle.trim()) return;

    logVolunteerHours({
      opportunityId: `custom-opp-${Date.now()}`,
      opportunityTitle: logOppTitle,
      ngoName: logNgoName,
      ngoCategory: 'Community Impact',
      completedDate: logDate,
      hoursLogged: Number(logHours),
      role: logRole,
      impactMetric: logImpact,
      supervisorName: 'Authorized Community Coordinator',
    });

    setIsLogHoursOpen(false);
    setLogOppTitle('');
  };

  const handleOpenCertificate = (record: ParticipationRecord) => {
    const cert = generateCertificate(record.id);
    if (cert) {
      setSelectedCertificate(cert);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Passport Profile Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white p-6 sm:p-10 border border-emerald-500/20 shadow-xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <img
                src={volunteerProfile.avatar}
                alt={volunteerProfile.name}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-emerald-400 shadow-lg"
              />
              <span className="absolute -bottom-2 -right-2 p-1.5 rounded-full bg-emerald-500 text-slate-950 shadow-md">
                <ShieldCheck className="w-4 h-4" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                  Verified Service Passport
                </span>
                <span className="text-xs text-slate-400">ID: {volunteerProfile.id}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {volunteerProfile.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mt-1 line-clamp-2">
                {volunteerProfile.bio}
              </p>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-3 bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
            <div className="text-center px-2">
              <div className="text-2xl font-black text-emerald-400">{volunteerProfile.verifiedHours}h</div>
              <div className="text-[10px] font-semibold text-slate-300 uppercase">Verified Hours</div>
            </div>
            <div className="text-center px-2 border-x border-white/10">
              <div className="text-2xl font-black text-teal-300">{volunteerProfile.completedProjectsCount}</div>
              <div className="text-[10px] font-semibold text-slate-300 uppercase">Projects</div>
            </div>
            <div className="text-center px-2">
              <div className="text-2xl font-black text-amber-300 flex items-center justify-center gap-1">
                <span>{volunteerProfile.rating}</span>
                <Star className="w-4 h-4 fill-amber-300" />
              </div>
              <div className="text-[10px] font-semibold text-slate-300 uppercase">Rating ({volunteerProfile.reviewsCount})</div>
            </div>
          </div>
        </div>
      </div>

      {/* Badges Section */}
      <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-amber-100 text-amber-800">
              <Award className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">Achievements & Milestone Badges</h2>
              <p className="text-xs text-slate-500">Unlocked through consistent community impact and verified hours</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {volunteerProfile.badges.map(badge => (
            <div
              key={badge.id}
              className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition-all flex items-start gap-3.5 group hover:border-amber-300"
            >
              <div className="text-3xl p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs shrink-0 group-hover:scale-110 transition-transform">
                {badge.icon}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-900 truncate">{badge.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2 leading-relaxed">{badge.description}</p>
                <span className="text-[10px] text-emerald-700 font-semibold block mt-1">
                  Earned {badge.earnedDate}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Participation Records History */}
      <section className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Verified Service Log</h2>
            <p className="text-xs text-slate-500">
              Official records confirmed by non-profit coordinators. Eligible for verified credentials.
            </p>
          </div>

          <button
            onClick={() => setIsLogHoursOpen(true)}
            className="px-4 py-2 bg-slate-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Log Additional Service Hours</span>
          </button>
        </div>

        {/* History table / cards */}
        <div className="space-y-3">
          {participationHistory.map(record => (
            <div
              key={record.id}
              className="p-5 rounded-2xl border border-slate-200 hover:border-emerald-300 transition-all bg-white shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 flex items-center gap-1 border border-emerald-200">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                    NGO VERIFIED
                  </span>
                  <span className="text-xs font-bold text-slate-600">{record.ngoName}</span>
                  <span className="text-xs text-slate-400">• {record.completedDate}</span>
                </div>

                <h3 className="text-sm font-bold text-slate-900">
                  {record.opportunityTitle}
                </h3>

                <div className="text-xs text-slate-600 flex items-center gap-3 flex-wrap">
                  <span>Role: <strong className="text-slate-800">{record.role}</strong></span>
                  <span>Impact: <strong className="text-emerald-700">{record.impactMetric}</strong></span>
                </div>

                <div className="text-[11px] text-slate-400">
                  Supervisor Sign-off: {record.supervisorName}
                </div>
              </div>

              {/* Hours pill & Certificate button */}
              <div className="flex items-center gap-3 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                <div className="text-right">
                  <div className="text-lg font-black text-emerald-700">{record.hoursLogged} hrs</div>
                  <div className="text-[10px] text-slate-400 uppercase font-semibold">Credited</div>
                </div>

                <button
                  onClick={() => handleOpenCertificate(record)}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 border border-slate-300 hover:border-emerald-300 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>View Certificate</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Log Hours Modal */}
      {isLogHoursOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Self-Report Service Hours</h3>
            <p className="text-xs text-slate-500 mb-4">Record hours served at community events for official NGO verification.</p>

            <form onSubmit={handleLogSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Service Opportunity / Event</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Community Clean-up at Ocean Beach"
                  value={logOppTitle}
                  onChange={e => setLogOppTitle(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Host Organization</label>
                  <input
                    type="text"
                    required
                    value={logNgoName}
                    onChange={e => setLogNgoName(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Hours Served</label>
                  <input
                    type="number"
                    step="0.5"
                    min="0.5"
                    max="24"
                    required
                    value={logHours}
                    onChange={e => setLogHours(Number(e.target.value))}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={logDate}
                    onChange={e => setLogDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Role</label>
                  <input
                    type="text"
                    value={logRole}
                    onChange={e => setLogRole(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Impact Achieved</label>
                <input
                  type="text"
                  placeholder="e.g. Cleared 60 lbs of plastics from coastline"
                  value={logImpact}
                  onChange={e => setLogImpact(e.target.value)}
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsLogHoursOpen(false)}
                  className="w-1/3 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-2/3 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl text-xs font-bold hover:brightness-105 transition-all shadow-md"
                >
                  Save & Verify Hours
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Certificate Modal */}
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
        />
      )}
    </div>
  );
};

// Verifiable Certificate Modal
const CertificateModal: React.FC<{
  certificate: Certificate;
  onClose: () => void;
}> = ({ certificate, onClose }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs animate-in fade-in">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full p-6 sm:p-10 border border-slate-200 relative">
        {/* Certificate Border Frame */}
        <div className="border-4 border-double border-amber-600/40 p-6 sm:p-8 rounded-2xl bg-radial from-amber-50/20 via-white to-amber-50/10 text-center relative overflow-hidden">
          {/* Top Seal */}
          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 text-white mx-auto flex items-center justify-center shadow-lg border-2 border-white mb-4">
            <Award className="w-8 h-8" />
          </div>

          <span className="text-[10px] uppercase tracking-widest font-black text-amber-800">
            Official Non-Profit Service Credential
          </span>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 mt-1 mb-2">
            Certificate of Community Impact
          </h2>

          <p className="text-xs text-slate-500 italic max-w-md mx-auto mb-6">
            This certifies that the dedicated individual below has completed distinguished volunteer service recognized by VolunteerMatch AI.
          </p>

          <div className="text-2xl font-bold text-emerald-800 underline decoration-amber-500 decoration-2 underline-offset-8 mb-4">
            {certificate.volunteerName}
          </div>

          <p className="text-xs text-slate-600 max-w-md mx-auto mb-6">
            Has successfully fulfilled <strong>{certificate.hoursCompleted} Verified Hours</strong> of dedicated community service contributing to:
            <br />
            <strong className="text-slate-900 text-sm mt-1 block">"{certificate.opportunityTitle}"</strong>
            <span className="text-xs text-slate-500">Under the auspices of {certificate.ngoName}</span>
          </p>

          {/* Signatures & Seal */}
          <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-left text-xs">
            <div>
              <div className="font-serif italic text-sm text-slate-800">{certificate.signatoryName}</div>
              <div className="text-[10px] text-slate-400 uppercase font-bold">{certificate.signatoryTitle}</div>
              <div className="text-[10px] text-slate-400">Date Issued: {certificate.issueDate}</div>
            </div>

            <div className="flex items-center gap-2">
              <div className="text-right">
                <div className="text-[10px] uppercase font-bold text-slate-400">Verification Hash</div>
                <div className="text-xs font-mono font-bold text-emerald-700">{certificate.verificationCode}</div>
                <div className="text-[10px] text-slate-400">Tamper-proof verifiable credential</div>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center border p-1">
                <QrCode className="w-10 h-10 text-slate-800" />
              </div>
            </div>
          </div>
        </div>

        {/* Modal Controls */}
        <div className="flex items-center justify-between pt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save as PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
