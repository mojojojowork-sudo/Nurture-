
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MILESTONES } from '../constants';
import { MilestoneStatus, UserState } from '../types';

interface Props {
  state: UserState;
  onUpdate: (id: string, status: MilestoneStatus) => void;
}

const MilestonesView: React.FC<Props> = ({ state, onUpdate }) => {
  const navigate = useNavigate();
  const [selectedMilestone, setSelectedMilestone] = useState<typeof MILESTONES[0] | null>(null);

  const ageMonths = 2; // Prototype fixed age
  const filtered = MILESTONES.filter(m => m.ageMonths <= ageMonths);

  return (
    <div className="h-full bg-background pb-xl">
      <header className="p-xl flex items-center gap-m bg-background/80 backdrop-blur-md sticky top-0 z-30 border-b border-surface-divider">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-primary transition-all active:scale-90">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-xl font-semibold text-text-primary">Month 2 Milestones</h2>
      </header>

      <div className="p-xl space-y-m">
        {filtered.map(m => (
          <div key={m.id} className="bg-surface-card p-l rounded-card border border-surface-divider/20 shadow-sm animate-fadeIn">
            <div className="flex justify-between items-start mb-m">
              <div className="flex-1">
                <div className="flex items-center gap-s mb-xs">
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-surface-elevated rounded-full text-text-secondary uppercase tracking-wider">{m.area}</span>
                  <button onClick={() => setSelectedMilestone(m)} className="text-text-helper hover:text-primary transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  </button>
                </div>
                <h4 className="font-semibold text-text-primary text-lg leading-tight">{m.title}</h4>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-s mt-m">
              {[
                { label: 'Not yet', value: MilestoneStatus.NOT_YET },
                { label: 'Sometimes', value: MilestoneStatus.SOMETIMES },
                { label: 'Yes', value: MilestoneStatus.YES }
              ].map(opt => {
                const isActive = state.milestoneProgress[m.id] === opt.value;
                return (
                  <button
                    key={opt.value}
                    onClick={() => onUpdate(m.id, opt.value)}
                    className={`text-xs py-2.5 rounded-m font-semibold transition-all border ${isActive ? 'bg-primary text-primary-onPrimary border-primary' : 'bg-surface-input border-surface-divider text-text-secondary'}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Bottom Sheet */}
      {selectedMilestone && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/80 backdrop-blur-sm p-xl" onClick={() => setSelectedMilestone(null)}>
          <div className="w-full max-w-md bg-surface-base rounded-t-sheet p-xl animate-slideUp border-x border-t border-surface-divider" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1.5 bg-surface-divider rounded-full mx-auto mb-xl"></div>
            <h3 className="text-2xl font-semibold mb-m text-text-primary">{selectedMilestone.title}</h3>
            <div className="space-y-m text-text-secondary leading-relaxed">
              <p className="text-base">{selectedMilestone.description}</p>
              <div className="bg-secondary-container/20 p-l rounded-card border border-secondary/10">
                <h5 className="font-bold text-secondary text-xs mb-1 uppercase tracking-widest">Why it matters</h5>
                <p className="text-text-secondary text-sm">This is an important indicator of core muscle strength and visual focus. Every child develops on their own unique timeline.</p>
              </div>
              <div className="flex items-start gap-2 text-[10px] text-text-helper font-medium uppercase tracking-wider">
                 <svg className="w-4 h-4 mt-xs flex-shrink-0" fill="currentColor" viewBox="0 0 24 24"><path d="M11 17h2v-6h-2v6zm1-15C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" /></svg>
                 <span>WHO Reference: {selectedMilestone.whoReference}</span>
              </div>
            </div>
            <button 
              className="w-full h-[56px] mt-xl bg-primary text-primary-onPrimary rounded-button font-bold transition-all active:scale-[0.98]"
              onClick={() => setSelectedMilestone(null)}
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MilestonesView;
