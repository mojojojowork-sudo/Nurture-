
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ACTIVITIES } from '../constants';
import { UserState, DevelopmentArea } from '../types';

interface Props {
  state: UserState;
}

const ActivitiesView: React.FC<Props> = ({ state }) => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<DevelopmentArea | 'All'>('All');

  const filtered = filter === 'All' ? ACTIVITIES : ACTIVITIES.filter(a => a.area === filter);
  const filters: (DevelopmentArea | 'All')[] = ['All', 'Motor', 'Cognitive', 'Language', 'Social'];

  return (
    <div className="h-full bg-background pb-xl animate-fadeIn">
      <header className="p-xl bg-background/80 backdrop-blur-md sticky top-0 z-30">
        <h2 className="text-[28px] font-semibold mb-l text-text-primary tracking-tight">Activities</h2>
        <div className="flex gap-s overflow-x-auto pb-2 -mx-xl px-xl no-scrollbar">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${filter === f ? 'bg-primary text-primary-onPrimary border-primary' : 'bg-surface-elevated border-surface-divider text-text-secondary'}`}
            >
              {f.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <div className="p-xl pt-0 space-y-m">
        {filtered.map(activity => (
          <div 
            key={activity.id} 
            onClick={() => navigate(`/activity/${activity.id}`)}
            className="bg-surface-card rounded-card border border-surface-divider/20 overflow-hidden cursor-pointer active:scale-[0.98] transition-all hover:border-primary/30"
          >
            <div className="p-l">
              <div className="flex justify-between items-start mb-s">
                <span className="text-[10px] font-bold px-2.5 py-1 bg-surface-elevated rounded-full text-text-helper uppercase tracking-widest">{activity.area}</span>
                <span className="text-[10px] font-bold text-text-helper uppercase tracking-tighter">{activity.duration}</span>
              </div>
              <h4 className="text-xl font-semibold mb-1 text-text-primary">{activity.name}</h4>
              <p className="text-sm text-text-secondary mb-l line-clamp-1">{activity.skill}</p>
              
              <div className="flex items-center gap-2">
                <div className="bg-secondary-container/20 px-3 py-1.5 rounded-m text-[10px] font-bold text-secondary border border-secondary/10 uppercase tracking-widest">
                  SAFE FOR {activity.ageRange}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivitiesView;
