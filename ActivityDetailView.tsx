
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ACTIVITIES } from '../constants';
import { UserState } from '../types';
import Button from '../components/Button';

interface Props {
  state: UserState;
  onToggle: (id: string) => void;
}

const ActivityDetailView: React.FC<Props> = ({ state, onToggle }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const activity = ACTIVITIES.find(a => a.id === id);

  if (!activity) return <div className="p-xl text-text-secondary bg-background h-full">Activity not found</div>;

  const isCompleted = state.completedActivities.includes(activity.id);

  return (
    <div className="h-full bg-background animate-fadeIn">
      <header className="p-xl flex items-center justify-between bg-background/80 backdrop-blur-md sticky top-0 z-30 border-b border-surface-divider">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-primary active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <span className="font-bold text-xs uppercase tracking-[0.2em] text-text-helper">{activity.area}</span>
        <div className="w-10"></div>
      </header>

      <div className="p-xl">
        <h2 className="text-[32px] font-semibold mb-m leading-tight text-text-primary tracking-tight">{activity.name}</h2>
        <div className="flex gap-m mb-xl">
          <div className="flex items-center gap-2 text-sm text-text-secondary bg-surface-elevated px-4 py-2 rounded-m border border-surface-divider/20">
             <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             {activity.duration}
          </div>
          <div className="flex items-center gap-2 text-sm text-text-secondary bg-surface-elevated px-4 py-2 rounded-m border border-surface-divider/20">
             <svg className="w-4 h-4 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
             {activity.skill}
          </div>
        </div>

        <section className="mb-xl">
          <h4 className="text-xs font-bold uppercase tracking-widest text-text-helper mb-l ml-1">Play Steps</h4>
          <div className="space-y-xl">
            {activity.steps.map((step, idx) => (
              <div key={idx} className="flex gap-l">
                <div className="w-8 h-8 rounded-m bg-primary-container text-primary font-bold flex items-center justify-center flex-shrink-0 text-sm border border-primary/20">
                  {idx + 1}
                </div>
                <p className="text-text-primary pt-1 leading-relaxed text-base">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-l bg-surface-card rounded-card border border-surface-divider/20 mb-xl">
          <div className="flex items-center gap-s mb-m text-alert font-bold text-xs uppercase tracking-widest">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
            <span>Safety Guidance</span>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">{activity.safetyNotes}</p>
        </section>

        <Button 
          fullWidth 
          variant={isCompleted ? 'tonal' : 'primary'}
          onClick={() => {
            onToggle(activity.id);
            if (!isCompleted) navigate('/home');
          }}
          className="mb-xl"
        >
          {isCompleted ? 'Activity Saved' : 'Mark as Done'}
          {isCompleted && <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>}
        </Button>
      </div>
    </div>
  );
};

export default ActivityDetailView;
