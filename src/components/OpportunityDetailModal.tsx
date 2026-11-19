import React, { useState } from 'react';
import { 
  X, 
  Clock, 
  Calendar, 
  ShieldCheck, 
  CheckCircle, 
  Send, 
  Award
} from 'lucide-react';
import { Opportunity } from '../types';
import { useApp } from '../context/AppContext';
import { AICompatibilityBadge } from './AICompatibilityBadge';
import { calculateCompatibilityScore } from '../utils/aiMatcher';

interface Props {
  opportunity: Opportunity;
  onClose: () => void;
}

export const OpportunityDetailModal: React.FC<Props> = ({ opportunity, onClose }) => {
  const { volunteerProfile, applyToOpportunity, applications } = useApp();
  const breakdown = calculateCompatibilityScore(volunteerProfile, opportunity);

  const [selectedShiftId, setSelectedShiftId] = useState<string>(
    opportunity.shifts[0]?.id || ''
  );
  const [personalNote, setPersonalNote] = useState<string>(
    `Hi ${opportunity.ngoName} team! I'm excited about this opportunity. I have experience in ${volunteerProfile.skills.slice(0, 2).join(' & ')} and would love to contribute to your ${opportunity.category} mission.`
  );

  const isApplied = applications.some(
    a => a.opportunityId === opportunity.id && a.volunteerId === volunteerProfile.id
  );

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    const success = applyToOpportunity(opportunity.id, personalNote, selectedShiftId);
    if (success) {
      onClose();
    }
  };

  const spotsLeft = opportunity.spotsTotal - opportunity.spotsFilled;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto border border-slate-100 relative flex flex-col">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-slate-700 bg-white/80 hover:bg-white rounded-full shadow-md backdrop-blur-xs transition-all hover:scale-105"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Banner */}
        <div className="relative h-56 sm:h-64 w-full bg-slate-900 shrink-0">
          <img
            src={opportunity.bannerImage || opportunity.ngoLogo}
            alt={opportunity.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Banner Overlays */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/90 text-slate-900">
                  {opportunity.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-500 text-white">
                  {opportunity.locationType.toUpperCase()}
                </span>
                {opportunity.urgency === 'Immediate Emergency' && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-rose-600 text-white animate-pulse">
                    CRITICAL NEED
                  </span>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white leading-tight drop-shadow-md">
                {opportunity.title}
              </h2>
            </div>

            <div className="shrink-0 hidden sm:block">
              <AICompatibilityBadge breakdown={breakdown} size="lg" />
            </div>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          {/* Mobile AI Badge view */}
          <div className="sm:hidden flex items-center justify-between p-3 bg-emerald-50 rounded-xl border border-emerald-100">
            <span className="text-xs font-bold text-emerald-900">Compatibility Score:</span>
            <AICompatibilityBadge breakdown={breakdown} size="sm" />
          </div>

          {/* NGO Profile Strip */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
            <div className="flex items-center gap-3">
              <img
                src={opportunity.ngoLogo}
                alt={opportunity.ngoName}
                className="w-12 h-12 rounded-xl object-cover border border-slate-200 bg-white"
              />
              <div>
                <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                  <span>{opportunity.ngoName}</span>
                  {opportunity.ngoVerified && (
                    <ShieldCheck className="w-4 h-4 text-emerald-600 fill-emerald-600" />
                  )}
                </div>
                <p className="text-xs text-slate-500">Official Non-Profit Organization</p>
              </div>
            </div>

            <div className="text-right text-xs text-slate-500">
              <div className="font-semibold text-slate-700">{spotsLeft} of {opportunity.spotsTotal} spots open</div>
              <div className="text-[11px] text-emerald-600 font-medium">Active Recruiting</div>
            </div>
          </div>

          {/* Impact Perk Alert */}
          <div className="flex items-start gap-3 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200">
            <Award className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-900">Direct Impact Metric</h4>
              <p className="text-xs text-emerald-800 font-medium mt-0.5">{opportunity.impactPerk}</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-2">About This Opportunity</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{opportunity.description}</p>
          </div>

          {/* Skills Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Required Skills
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {opportunity.requiredSkills.map(skill => {
                  const has = volunteerProfile.skills.some(vs =>
                    vs.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(vs.toLowerCase())
                  );
                  return (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                        has
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {has ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> : '•'}
                      {skill} {has && '(You have this)'}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Experience & Commitment
              </h4>
              <ul className="text-xs text-slate-600 space-y-1.5">
                <li>• Level: <strong className="text-slate-800">{opportunity.requiredExperience}</strong></li>
                <li>• Time: <strong className="text-slate-800">{opportunity.timeCommitment}</strong></li>
                <li>• Location: <strong className="text-slate-800">{opportunity.address || opportunity.location}</strong></li>
              </ul>
            </div>
          </div>

          {/* Prerequisites */}
          {opportunity.prerequisites && opportunity.prerequisites.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                Prerequisites & Preparation
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                {opportunity.prerequisites.map((p, i) => (
                  <li key={i} className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Shifts Selection & Application Section */}
          <div className="pt-4 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-3">
              Select Your Shift
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
              {opportunity.shifts.map(shift => {
                const isSelected = selectedShiftId === shift.id;
                return (
                  <label
                    key={shift.id}
                    onClick={() => setSelectedShiftId(shift.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-50/80 border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                          {shift.dayOfWeek}, {shift.date}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                          {shift.enrolled}/{shift.capacity} Filled
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 flex items-center gap-1 mb-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {shift.startTime} – {shift.endTime}
                      </div>
                    </div>
                    {shift.notes && (
                      <p className="text-[11px] text-slate-500 italic border-t border-slate-100 pt-1.5 mt-1">
                        {shift.notes}
                      </p>
                    )}
                  </label>
                );
              })}
            </div>

            {/* Note & Submit Form */}
            {isApplied ? (
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-2">
                <CheckCircle className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="text-sm font-bold text-emerald-950">Application Confirmed & Shift Scheduled!</h4>
                <p className="text-xs text-emerald-800">
                  You are registered for this opportunity. Find your shift in the <strong>My Schedule</strong> tab.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmitApplication} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Introduction Note to {opportunity.ngoName}
                  </label>
                  <textarea
                    rows={2}
                    value={personalNote}
                    onChange={e => setPersonalNote(e.target.value)}
                    className="w-full text-xs p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden bg-slate-50"
                    placeholder="Tell the organizer why you'd like to join..."
                  />
                </div>

                <div className="flex items-center justify-between gap-4">
                  <div className="text-xs text-slate-500">
                    Applying as <strong className="text-slate-800">{volunteerProfile.name}</strong> ({volunteerProfile.email})
                  </div>

                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs sm:text-sm rounded-xl shadow-md transition-all active:scale-95 flex items-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    Confirm & Add to Schedule
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
