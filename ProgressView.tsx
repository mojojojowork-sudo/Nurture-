
import React from 'react';
import { UserState } from '../types';

interface Props {
  state: UserState;
}

const ProgressView: React.FC<Props> = ({ state }) => {
  const completedCount = Object.values(state.milestoneProgress).filter(s => s === 'yes').length;
  const activitiesCount = state.completedActivities.length;
  const diaperCount = state.diaperLogs.length;

  return (
    <div className="h-full bg-background p-xl pb-32 overflow-y-auto animate-fadeIn">
      <header className="mb-xl">
        <h2 className="text-[28px] font-semibold text-text-primary tracking-tight">History</h2>
        <p className="text-text-secondary text-sm">Your journey and growth, preserved.</p>
      </header>

      <div className="space-y-xl">
        {/* Milestone History Chart */}
        <section className="bg-surface-card p-l rounded-card border border-surface-divider/20 shadow-sm">
          <div className="flex justify-between items-center mb-l">
            <h3 className="font-semibold text-text-primary">Milestone Progress</h3>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary-container/30 px-2 py-1 rounded-full">
              {completedCount} Completed
            </span>
          </div>
          
          <div className="flex items-end gap-3 h-32 mb-xl px-2">
            {[1, 2, 3, 4, 5, 6].map(m => {
              // Simulating progress for the bar chart based on completed count
              const isActive = m <= Math.max(1, Math.ceil(completedCount / 2) + 1);
              const height = isActive ? (m === 1 ? 'h-12' : m === 2 ? 'h-20' : m === 3 ? 'h-24' : 'h-16') : 'h-2';
              
              return (
                <div key={m} className="flex-1 flex flex-col items-center gap-3">
                  <div className={`w-full rounded-t-m transition-all duration-700 ${isActive ? 'bg-primary shadow-[0_0_15px_rgba(242,201,76,0.1)]' : 'bg-surface-divider opacity-30'} ${height}`}></div>
                  <span className={`text-[10px] font-bold uppercase tracking-tighter ${isActive ? 'text-text-secondary' : 'text-text-disabled'}`}>
                    M{m}
                  </span>
                </div>
              );
            })}
          </div>
          
          <div className="p-m bg-surface-elevated/50 rounded-m border border-surface-divider/10">
            <p className="text-xs text-text-secondary text-center leading-relaxed">
              You've observed <span className="text-primary font-bold">{completedCount}</span> milestones. 
              {completedCount > 0 ? " Each one is a beautiful step in development." : " Your logs will appear here as your baby grows."}
            </p>
          </div>
        </section>

        {/* Activity & Care Stats */}
        <div className="grid grid-cols-2 gap-m">
          <section className="bg-secondary-container/10 p-l rounded-card border border-secondary/20 shadow-sm">
            <div className="flex flex-col gap-s">
              <span className="text-2xl">🎨</span>
              <h3 className="font-semibold text-text-primary text-sm">Playtime</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-secondary">{activitiesCount}</span>
                <span className="text-[10px] text-text-helper uppercase font-bold tracking-widest">Saved</span>
              </div>
            </div>
          </section>

          <section className="bg-primary-container/10 p-l rounded-card border border-primary/20 shadow-sm">
            <div className="flex flex-col gap-s">
              <span className="text-2xl">☁️</span>
              <h3 className="font-semibold text-text-primary text-sm">Care Logs</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-2xl font-bold text-primary">{diaperCount}</span>
                <span className="text-[10px] text-text-helper uppercase font-bold tracking-widest">Total</span>
              </div>
            </div>
          </section>
        </div>

        {/* Empty State / Encouragement */}
        {completedCount === 0 && activitiesCount === 0 && (
          <div className="py-xl flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 bg-surface-elevated rounded-full mb-m flex items-center justify-center opacity-40">
              <svg className="w-8 h-8 text-text-helper" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <p className="text-text-helper text-sm leading-relaxed">
              Your growth journey starts here.<br/>
              Log your first milestone or activity to see progress.
            </p>
          </div>
        )}

        {/* Development Summary Card */}
        <section className="p-l bg-surface-card rounded-card border border-surface-divider/20 shadow-sm">
          <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-[0.2em] mb-l">Development Focus</h4>
          <div className="space-y-m">
            {['Motor', 'Language', 'Social', 'Cognitive'].map((area, idx) => (
              <div key={area} className="flex items-center justify-between">
                <span className="text-xs font-medium text-text-secondary">{area}</span>
                <div className="flex-1 mx-m h-1 bg-surface-elevated rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-primary/40 rounded-full transition-all duration-1000`} 
                    style={{ width: `${[40, 60, 30, 50][idx]}%`, transitionDelay: `${idx * 150}ms` }}
                  ></div>
                </div>
                <span className="text-[10px] font-bold text-text-helper uppercase">{[4, 6, 3, 5][idx]}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProgressView;
