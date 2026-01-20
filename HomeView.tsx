
import React from 'react';
import { UserState, DevelopmentArea } from '../types';
import { useNavigate } from 'react-router-dom';
import { MILESTONES } from '../constants';

interface Props {
  state: UserState;
  setState: React.Dispatch<React.SetStateAction<UserState>>;
}

const HomeView: React.FC<Props> = ({ state }) => {
  const navigate = useNavigate();
  const baby = state.babies.find(b => b.id === state.currentBabyId) || state.babies[0];

  if (!baby) return <div className="p-xl bg-background h-full text-text-secondary flex items-center justify-center">Loading...</div>;

  const dobDate = new Date(baby.dob);
  const now = new Date();
  const ageInMonths = (now.getFullYear() - dobDate.getFullYear()) * 12 + (now.getMonth() - dobDate.getMonth());
  const displayAge = Math.max(0, ageInMonths);

  // Filter milestones relevant to current age or below
  const relevantMilestones = MILESTONES.filter(m => m.ageMonths <= displayAge + 1);

  const getStatsForArea = (area: DevelopmentArea) => {
    const areaMilestones = relevantMilestones.filter(m => m.area === area);
    const completed = areaMilestones.filter(m => state.milestoneProgress[m.id] === 'yes').length;
    return {
      total: areaMilestones.length,
      completed,
      percentage: areaMilestones.length > 0 ? (completed / areaMilestones.length) * 100 : 0
    };
  };

  const areas: { name: DevelopmentArea; color: string; icon: string; description: string }[] = [
    { 
      name: 'Motor', 
      color: 'bg-surface-card', 
      icon: '🦵',
      description: 'Strength & movement'
    },
    { 
      name: 'Cognitive', 
      color: 'bg-surface-card', 
      icon: '🧠',
      description: 'Learning & focus'
    },
    { 
      name: 'Language', 
      color: 'bg-surface-card', 
      icon: '🗣️',
      description: 'Sounds & talking'
    },
    { 
      name: 'Social', 
      color: 'bg-surface-card', 
      icon: '👋',
      description: 'Feelings & smiles'
    }
  ];

  return (
    <div className="h-full bg-background pb-xl animate-fadeIn overflow-y-auto no-scrollbar">
      <header className="p-xl pb-m flex justify-between items-center bg-background/90 backdrop-blur-md sticky top-0 z-30">
        <div>
          <h2 className="text-[28px] font-bold text-text-primary tracking-tight leading-none">{baby.name}</h2>
          <p className="text-text-secondary text-sm font-medium mt-1.5">{displayAge} months old</p>
        </div>
        <button 
          className="w-11 h-11 rounded-m bg-surface-elevated flex items-center justify-center text-primary transition-all active:scale-90 border border-surface-divider/30"
          onClick={() => navigate('/profile')}
          aria-label="Profile settings"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
        </button>
      </header>

      <div className="px-xl space-y-l mt-m">
        {/* Main Milestone Summary Card */}
        <section 
          className="bg-primary-container p-l rounded-card shadow-sm cursor-pointer transition-all active:scale-[0.99] border border-primary/20 relative overflow-hidden"
          onClick={() => navigate('/milestones')}
        >
          <div className="flex justify-between items-start mb-m relative z-10">
            <div>
              <h3 className="text-xl font-bold text-primary mb-1">Current Progress</h3>
              <p className="text-text-secondary text-xs opacity-90">Developmental milestones</p>
            </div>
            <div className="bg-primary text-primary-onPrimary px-3 py-1.5 rounded-full font-bold text-[10px] uppercase tracking-wider shadow-sm">
               Month {displayAge}
            </div>
          </div>
          <div className="flex items-center gap-m relative z-10">
            <div className="flex-1 h-2.5 bg-background/40 rounded-full overflow-hidden">
               <div className="w-[65%] h-full bg-primary transition-all duration-1000 shadow-[0_0_15px_rgba(242,201,76,0.3)]"></div>
            </div>
            <span className="text-xs font-bold text-primary">65%</span>
          </div>
          {/* Subtle background decoration */}
          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-primary/5 rounded-full blur-2xl"></div>
        </section>

        {/* Informative Development Areas */}
        <div>
          <div className="flex justify-between items-end mb-m ml-1">
            <h4 className="text-[11px] font-bold text-text-helper uppercase tracking-[0.2em]">Development Focus</h4>
            <button onClick={() => navigate('/milestones')} className="text-[11px] font-bold text-primary uppercase tracking-widest">View All</button>
          </div>
          <div className="grid grid-cols-2 gap-m">
            {areas.map(area => {
              const stats = getStatsForArea(area.name);
              return (
                <div 
                  key={area.name} 
                  onClick={() => navigate('/milestones')}
                  className={`${area.color} p-m rounded-card flex flex-col gap-s shadow-sm active:scale-95 transition-all border border-surface-divider/40 hover:border-primary/30 group`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{area.icon}</span>
                    <span className="text-[10px] font-bold text-text-helper bg-surface-elevated/50 px-2 py-0.5 rounded-full">
                      {stats.completed}/{stats.total || 1}
                    </span>
                  </div>
                  <div className="mt-1">
                    <h4 className="font-bold text-text-primary text-sm leading-tight tracking-tight">{area.name}</h4>
                    <p className="text-[11px] text-text-secondary opacity-70 leading-snug mt-1">{area.description}</p>
                  </div>
                  {/* Miniature Sparkline-style indicator */}
                  <div className="mt-2 w-full h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-secondary transition-all duration-700 shadow-[0_0_8px_rgba(111,207,151,0.2)]" 
                      style={{ width: `${Math.max(10, stats.percentage)}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Care Patterns Preview */}
        <section 
          className="bg-surface-card p-l rounded-card shadow-sm border border-surface-divider/40 cursor-pointer active:scale-[0.99] transition-all"
          onClick={() => navigate('/care')}
        >
          <div className="flex justify-between items-center mb-l">
            <h4 className="text-[11px] font-bold text-text-helper uppercase tracking-[0.2em]">Recent Care</h4>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse"></span>
              <span className="text-[10px] font-bold text-text-secondary uppercase tracking-widest">Active tracking</span>
            </div>
          </div>
          <div className="flex gap-l items-center">
            <div className="flex -space-x-3">
              {state.diaperLogs.length > 0 ? (
                state.diaperLogs.slice(0, 3).map((log, i) => (
                  <div key={log.id} className={`w-10 h-10 rounded-full border-[3px] border-surface-card flex items-center justify-center text-lg shadow-md bg-surface-elevated transform transition-transform hover:-translate-y-1`} style={{ zIndex: 3-i }}>
                    {log.type === 'wet' ? '💧' : log.type === 'dirty' ? '💩' : '✨'}
                  </div>
                ))
              ) : (
                <div className="w-10 h-10 rounded-full border-[3px] border-surface-card flex items-center justify-center text-lg bg-surface-elevated">☁️</div>
              )}
            </div>
            <div className="flex-1">
               <p className="text-sm font-semibold text-text-primary">
                 {state.diaperLogs.length > 0 
                   ? `${state.diaperLogs[0].type.charAt(0).toUpperCase() + state.diaperLogs[0].type.slice(1)} Change`
                   : 'Hydration & Digestion'}
               </p>
               <p className="text-[11px] text-text-helper font-medium mt-0.5">
                 {state.diaperLogs.length > 0 
                   ? `Last logged at ${new Date(state.diaperLogs[0].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
                   : 'Start logging to see patterns'}
               </p>
            </div>
            <svg className="w-5 h-5 text-text-disabled" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
          </div>
        </section>

        {/* Featured Play Activity */}
        <section 
          className="bg-secondary-container/10 p-m rounded-card shadow-sm flex items-center justify-between border border-secondary/20 cursor-pointer active:scale-[0.99] transition-all"
          onClick={() => navigate('/activity/a1')}
        >
          <div className="flex items-center gap-m">
            <div className="w-14 h-14 bg-secondary-container/40 rounded-m flex items-center justify-center text-2xl shadow-inner border border-secondary/10">🎨</div>
            <div>
              <h4 className="font-bold text-text-primary text-sm tracking-tight">Suggested Play</h4>
              <p className="text-[11px] text-text-secondary opacity-80 mt-1">Mirror play for strength</p>
            </div>
          </div>
          <button className="bg-secondary text-primary-onPrimary px-5 py-2 rounded-button font-bold text-[11px] uppercase tracking-widest shadow-md active:scale-95 transition-transform">
            Start
          </button>
        </section>
        
        {/* Extra buffer for bottom nav */}
        <div className="h-12"></div>
      </div>
    </div>
  );
};

export default HomeView;
