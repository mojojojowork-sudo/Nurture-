
import React from 'react';
import { UserState } from '../types';

interface Props {
  state: UserState;
}

const InsightsView: React.FC<Props> = ({ state }) => {
  const today = new Date().toLocaleDateString();
  const todayDiapers = state.diaperLogs.filter(l => new Date(l.timestamp).toLocaleDateString() === today);
  const wetCount = todayDiapers.filter(l => l.type === 'wet' || l.type === 'mixed').length;

  return (
    <div className="h-full bg-background p-xl animate-fadeIn flex flex-col">
      <header className="mb-xl">
        <h2 className="text-[28px] font-semibold text-text-primary tracking-tight">Insights</h2>
        <p className="text-text-secondary">Gentle guidance for your journey.</p>
      </header>

      <div className="space-y-xl flex-1 overflow-y-auto no-scrollbar pb-xl">
        {/* Care Insights */}
        <section className="bg-primary-container/20 p-l rounded-card border border-primary/10 shadow-sm">
          <div className="flex items-center gap-s mb-m">
            <span className="text-xl">🥛</span>
            <h4 className="text-lg font-semibold text-primary">Hydration & Digestion</h4>
          </div>
          {wetCount >= 4 ? (
            <p className="text-sm text-text-secondary leading-relaxed opacity-90">
              You've logged {wetCount} wet diapers today. Consistent wet diapers are a wonderful sign of good hydration and steady feeding. You're doing a great job observing these subtle signs.
            </p>
          ) : (
            <p className="text-sm text-text-secondary leading-relaxed opacity-90">
              Continuing to track wet and dirty diapers will help us build a gentle picture of your baby's unique patterns. Most babies have their own little rhythms that change as they grow.
            </p>
          )}
        </section>

        {/* Milestone Insight */}
        <section className="bg-secondary-container/20 p-l rounded-card border border-secondary/10 shadow-sm">
          <h4 className="text-lg font-semibold text-secondary mb-m">Strong Start in Motor Skills!</h4>
          <p className="text-sm text-text-secondary leading-relaxed opacity-90">
            Your baby is showing great head control during tummy time. This foundation will soon lead to rolling and eventually sitting. Every little effort is a big step.
          </p>
        </section>

        {/* Growth Observations */}
        <section className="bg-surface-card p-l rounded-card border border-surface-divider/20 shadow-sm">
          <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-[0.2em] mb-xl">Patterns We're Seeing</h4>
          <div className="space-y-xl">
            {[
              { label: 'Social Engagement', value: 80, color: 'bg-primary' },
              { label: 'Care Consistency', value: 65, color: 'bg-secondary' },
              { label: 'Active Playtime', value: 45, color: 'bg-alert' }
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between text-[10px] font-bold mb-s uppercase tracking-widest text-text-helper">
                   <span>{item.label}</span>
                   <span className="text-text-secondary">Building</span>
                </div>
                <div className="w-full h-1.5 bg-surface-elevated rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full transition-all duration-1000 shadow-sm`} style={{ width: `${item.value}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="p-l bg-surface-elevated border border-dashed border-surface-divider rounded-card">
          <div className="flex items-center gap-2 mb-m">
            <span className="text-xl">💡</span>
            <h4 className="font-semibold text-text-primary">Gentle Note</h4>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed italic">
            "Digestion patterns can change during growth spurts or as feeding rhythms evolve. If you ever have specific concerns, your pediatrician is always your best partner for personalized medical guidance."
          </p>
        </section>
      </div>
    </div>
  );
};

export default InsightsView;
