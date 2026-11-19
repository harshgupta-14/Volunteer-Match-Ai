import React from 'react';
import { 
  Heart, 
  Sparkles, 
  Calendar, 
  CheckSquare, 
  Award, 
  Building2, 
  UserCheck, 
  Bot, 
  RotateCcw,
  Sliders
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface Props {
  onOpenProfile: () => void;
}

export const Navbar: React.FC<Props> = ({ onOpenProfile }) => {
  const { 
    userRole, 
    setUserRole, 
    activeTab, 
    setActiveTab, 
    volunteerProfile,
    aiAssistantOpen,
    setAiAssistantOpen,
    resetToDemoData
  } = useApp();

  const navItems = [
    { id: 'opportunities', label: 'Opportunities & AI Match', icon: Sparkles },
    { id: 'schedule', label: 'My Schedule', icon: Calendar },
    { id: 'tasks', label: 'Task Board', icon: CheckSquare },
    { id: 'passport', label: 'Service Passport', icon: Award },
    { id: 'ngo-hub', label: 'NGO Coordinator Hub', icon: Building2 },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-xs">
      {/* Top Banner Bar for Role & AI notice */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white text-xs px-4 py-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="bg-white/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider text-[10px]">
            AI Engine v2.4 Active
          </span>
          <span className="hidden sm:inline">
            Matching volunteer skills, causes, and availability with verified community impact.
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {/* Persona Switcher */}
          <div className="flex items-center bg-black/20 rounded-lg p-0.5 text-xs font-semibold">
            <button
              onClick={() => {
                setUserRole('volunteer');
                if (activeTab === 'ngo-hub') setActiveTab('opportunities');
              }}
              className={`px-2.5 py-0.5 rounded-md transition-all flex items-center gap-1.5 ${
                userRole === 'volunteer'
                  ? 'bg-white text-emerald-800 shadow-xs font-bold'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Volunteer View
            </button>
            <button
              onClick={() => {
                setUserRole('ngo');
                setActiveTab('ngo-hub');
              }}
              className={`px-2.5 py-0.5 rounded-md transition-all flex items-center gap-1.5 ${
                userRole === 'ngo'
                  ? 'bg-white text-indigo-900 shadow-xs font-bold'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              NGO Coordinator
            </button>
          </div>

          <button
            onClick={resetToDemoData}
            title="Reset to fresh demo seed data"
            className="text-white/75 hover:text-white flex items-center gap-1 text-[11px] hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            <span className="hidden md:inline">Reset Demo</span>
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div 
              onClick={() => setActiveTab('opportunities')}
              className="flex items-center gap-2.5 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
                <Heart className="w-5 h-5 fill-white" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xl font-extrabold tracking-tight text-slate-900">
                    VolunteerMatch
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-black px-1.5 py-0.5 rounded-md border border-emerald-300">
                    AI
                  </span>
                </div>
                <p className="text-[10px] font-medium text-slate-500 -mt-1 hidden sm:block">
                  Smart Volunteer & NGO Matching
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-bold shadow-xs border border-emerald-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-600' : 'text-slate-400'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5">
            {/* AI Assistant Button */}
            <button
              onClick={() => setAiAssistantOpen(!aiAssistantOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl text-xs font-bold shadow-xs hover:shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer"
            >
              <Bot className="w-4 h-4 animate-bounce" />
              <span className="hidden sm:inline">Ask AI Matchmaker</span>
            </button>

            {/* Profile Pill (Maya Chen) */}
            <div 
              onClick={onOpenProfile}
              className="flex items-center gap-2 p-1.5 pr-3 rounded-full border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer transition-colors shadow-xs"
              title="Edit Skills, Availability & Preferences"
            >
              <img
                src={volunteerProfile.avatar}
                alt={volunteerProfile.name}
                className="w-7 h-7 rounded-full object-cover ring-2 ring-emerald-500/50"
              />
              <div className="text-left hidden lg:block">
                <div className="text-xs font-bold text-slate-800 leading-tight">
                  {volunteerProfile.name}
                </div>
                <div className="text-[10px] text-emerald-600 font-semibold">
                  {volunteerProfile.verifiedHours} hrs • Level 1
                </div>
              </div>
              <Sliders className="w-3.5 h-3.5 text-slate-400 hover:text-slate-700 ml-1" />
            </div>
          </div>
        </div>

        {/* Mobile Navigation bar */}
        <div className="flex md:hidden items-center justify-between py-2 border-t border-slate-100 overflow-x-auto gap-2">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-50 text-emerald-700 font-bold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label.split(' ')[0]}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
