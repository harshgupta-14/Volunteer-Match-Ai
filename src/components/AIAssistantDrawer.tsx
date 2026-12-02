import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Bot,
  Send,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Opportunity } from '../types';
import { searchOpportunitiesAI } from '../utils/aiMatcher';

interface Props {
  onSelectOpportunity: (opp: Opportunity) => void;
}

interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  matchedOpps?: Opportunity[];
}

export const AIAssistantDrawer: React.FC<Props> = ({ onSelectOpportunity }) => {
  const {
    aiAssistantOpen,
    setAiAssistantOpen,
    volunteerProfile,
    opportunities
  } = useApp();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'ai',
      text: `Hello ${volunteerProfile.name}! 👋 I am your VolunteerMatch AI Assistant. I have analyzed your skills (${volunteerProfile.skills.slice(0, 3).join(', ')}), interests in ${volunteerProfile.interests[0]}, and weekend availability. How can I help you make an impact today?`,
      timestamp: 'Just now'
    }
  ]);

  if (!aiAssistantOpen) return null;

  const quickPrompts = [
    'What opportunities best match my Python & Teaching skills?',
    'Show me upcoming Saturday morning shifts in SF',
    'How do I earn my next Century Club badge?',
    'Tell me about CodeForHope Foundation',
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInput('');

    // Generate intelligent AI Response
    setTimeout(() => {
      const lower = text.toLowerCase();
      let responseText = '';
      let matchedOpps: Opportunity[] = [];

      if (lower.includes('python') || lower.includes('teach') || lower.includes('code') || lower.includes('web')) {
        matchedOpps = opportunities.filter(o =>
          o.requiredSkills.includes('Python') ||
          o.requiredSkills.includes('Teaching & Tutoring') ||
          o.requiredSkills.includes('Web Development')
        );
        responseText = `Based on your proficiency in Python and Web Development, I highly recommend the **Weekend Python & Web Mentor** opportunity with CodeForHope Foundation (97% compatibility score!). It features 4-student breakout sessions and Saturday morning shifts.`;
      } else if (lower.includes('saturday') || lower.includes('shift') || lower.includes('weekend')) {
        matchedOpps = opportunities.filter(o =>
          o.shifts.some(s => s.dayOfWeek === 'Saturday')
        );
        responseText = `You are available on Saturdays! Here are our highest-rated Saturday shifts, including high-urgency community food pantry distribution and student coding workshops:`;
      } else if (lower.includes('badge') || lower.includes('century') || lower.includes('hour')) {
        responseText = `You currently have **${volunteerProfile.verifiedHours} verified service hours**! You have already earned Level 1 of the Century Club. Completing just **17.5 more hours** will automatically unlock the Century Club Level 2 (60 Hours) Gold Badge and generate a special commendation certificate!`;
      } else if (lower.includes('codeforhope')) {
        matchedOpps = opportunities.filter(o => o.ngoId === 'ngo-2');
        responseText = `**CodeForHope Foundation** is a 5-star verified non-profit founded in 2019. They have empowered 1,200+ students from underrepresented communities. They currently have 2 open opportunities that match your background!`;
      } else {
        const aiSearch = searchOpportunitiesAI(text, opportunities, volunteerProfile);
        matchedOpps = aiSearch.slice(0, 2).map(r => r.opportunity);
        responseText = `I analyzed our community database for "${text}". Here are the top opportunities that harmonize with your experience level (${volunteerProfile.experienceLevel}) and passions:`;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        matchedOpps
      };

      setMessages(prev => [...prev, aiMsg]);
    }, 450);
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[440px] bg-white dark:bg-slate-900 shadow-2xl border-l border-slate-200 dark:border-slate-800 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Drawer Header */}
      <div className="p-4 bg-gradient-to-r from-[#fff5f8] to-[#ffe4ee] dark:from-slate-950 dark:via-emerald-950 dark:to-slate-900 text-slate-900 dark:text-white flex items-center justify-between border-b border-pink-200 dark:border-emerald-500/20">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-600 flex items-center justify-center text-white shadow-md">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">VolunteerMatch AI</h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping" />
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-300">Active Matchmaker Assistant</p>
          </div>
        </div>

        <button
          onClick={() => setAiAssistantOpen(false)}
          className="p-1.5 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fff5f8] dark:bg-slate-950">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed shadow-xs ${msg.sender === 'user'
                ? 'bg-slate-900 dark:bg-emerald-600 text-white rounded-br-xs'
                : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-bl-xs'
                }`}
            >
              {msg.sender === 'ai' && (
                <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-1">
                  <Sparkles className="w-3 h-3" />
                  AI Match Recommendation
                </div>
              )}
              <div className="whitespace-pre-line">{msg.text}</div>
            </div>

            {/* If matched opportunities attached */}
            {msg.matchedOpps && msg.matchedOpps.length > 0 && (
              <div className="mt-2.5 w-full space-y-2">
                {msg.matchedOpps.map(opp => (
                  <div
                    key={opp.id}
                    onClick={() => {
                      onSelectOpportunity(opp);
                      setAiAssistantOpen(false);
                    }}
                    className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-emerald-300/80 dark:border-emerald-700/60 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={opp.ngoLogo}
                        alt={opp.ngoName}
                        className="w-8 h-8 rounded-lg object-cover border border-slate-200 dark:border-slate-700"
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                          {opp.title}
                        </h4>
                        <div className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                          <span>{opp.ngoName}</span> • <span className="text-emerald-700 dark:text-emerald-400 font-bold">{opp.timeCommitment}</span>
                        </div>
                      </div>
                    </div>

                    <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                  </div>
                ))}
              </div>
            )}

            <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 px-1">{msg.timestamp}</span>
          </div>
        ))}
      </div>

      {/* Suggested Quick Prompts */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
        {quickPrompts.map((p, i) => (
          <button
            key={i}
            onClick={() => handleSend(p)}
            className="text-[11px] whitespace-nowrap bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/60 text-slate-700 dark:text-slate-200 hover:text-emerald-800 dark:hover:text-emerald-300 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all cursor-pointer"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input bar */}
      <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask AI for opportunities, shifts, or advice..."
            className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-hidden"
          />
          <button
            type="submit"
            className="p-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl shadow-xs transition-all active:scale-95 cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
