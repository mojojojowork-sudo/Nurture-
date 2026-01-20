
import React, { useState } from 'react';
import { UserState, DiaperLog, DiaperType, PoopColor, PoopConsistency, WetHeaviness } from '../types';
import Button from '../components/Button';

interface Props {
  state: UserState;
  onAddLog: (log: DiaperLog) => void;
  onDeleteLog: (id: string) => void;
}

const CareView: React.FC<Props> = ({ state, onAddLog, onDeleteLog }) => {
  const [isLogging, setIsLogging] = useState(false);
  const [logStep, setLogStep] = useState<'type' | 'details'>('type');
  const [selectedType, setSelectedType] = useState<DiaperType | null>(null);
  const [details, setDetails] = useState<{
    color?: PoopColor;
    consistency?: PoopConsistency;
    heaviness?: WetHeaviness;
    notes?: string;
  }>({});

  const today = new Date().toLocaleDateString();
  const todayLogs = state.diaperLogs.filter(l => new Date(l.timestamp).toLocaleDateString() === today);
  
  const counts = {
    wet: todayLogs.filter(l => l.type === 'wet').length,
    dirty: todayLogs.filter(l => l.type === 'dirty').length,
    mixed: todayLogs.filter(l => l.type === 'mixed').length
  };

  const resetLog = () => {
    setIsLogging(false);
    setLogStep('type');
    setSelectedType(null);
    setDetails({});
  };

  const handleSave = () => {
    if (!selectedType) return;
    const newLog: DiaperLog = {
      id: Math.random().toString(36).substr(2, 9),
      type: selectedType,
      timestamp: new Date().toISOString(),
      ...details
    };
    onAddLog(newLog);
    resetLog();
  };

  const formatTime = (iso: string) => {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="h-full bg-background animate-fadeIn flex flex-col">
      <header className="p-xl bg-background/80 backdrop-blur-md border-b border-surface-divider z-30">
        <h2 className="text-[28px] font-semibold text-text-primary tracking-tight">Care</h2>
        <p className="text-text-secondary text-sm">Logging patterns, supporting growth.</p>
      </header>

      <div className="flex-1 overflow-y-auto p-xl space-y-xl pb-32">
        {/* Today Summary */}
        <div className="bg-surface-card p-l rounded-card border border-surface-divider/20 shadow-sm flex justify-around items-center">
          {[
            { label: 'Wet', count: counts.wet, icon: '💧' },
            { label: 'Dirty', count: counts.dirty, icon: '💩' },
            { label: 'Mixed', count: counts.mixed, icon: '✨' }
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <span className="text-2xl block mb-s">{stat.icon}</span>
              <span className="text-xl font-bold text-text-primary block">{stat.count}</span>
              <span className="text-[10px] text-text-helper uppercase font-bold tracking-widest">{stat.label}</span>
            </div>
          ))}
        </div>

        <Button fullWidth onClick={() => setIsLogging(true)}>
          Log Diaper Change
        </Button>

        {/* History */}
        <section>
          <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-[0.2em] mb-l ml-1">Today's History</h4>
          <div className="space-y-m">
            {todayLogs.length === 0 ? (
              <div className="p-xl text-center border-2 border-dashed border-surface-divider rounded-card opacity-50">
                <p className="text-text-helper text-sm">No logs yet today. Consistency helps notice patterns.</p>
              </div>
            ) : (
              todayLogs.map(log => (
                <div key={log.id} className="bg-surface-elevated p-m rounded-m border border-surface-divider/30 flex justify-between items-center animate-fadeIn">
                  <div className="flex items-center gap-m">
                    <span className="text-xl">
                      {log.type === 'wet' ? '💧' : log.type === 'dirty' ? '💩' : '✨'}
                    </span>
                    <div>
                      <h5 className="font-semibold text-text-primary text-sm capitalize">{log.type} Change</h5>
                      <div className="flex gap-2 mt-0.5">
                        {log.consistency && <span className="text-[10px] text-text-secondary bg-surface-card px-1.5 py-0.5 rounded-sm capitalize">{log.consistency}</span>}
                        {log.heaviness && <span className="text-[10px] text-text-secondary bg-surface-card px-1.5 py-0.5 rounded-sm capitalize">{log.heaviness}</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-text-helper block">{formatTime(log.timestamp)}</span>
                    <button 
                      onClick={() => onDeleteLog(log.id)}
                      className="text-[10px] text-alert/60 font-bold uppercase mt-1"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Logging Sheet */}
      {isLogging && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-background/90 backdrop-blur-md p-xl animate-fadeIn" onClick={resetLog}>
          <div className="w-full max-w-md bg-surface-base rounded-t-sheet p-xl pt-m animate-slideUp border border-surface-divider/50 shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="w-12 h-1.5 bg-surface-divider/50 rounded-full mx-auto mb-xl"></div>
            
            {logStep === 'type' ? (
              <>
                <h3 className="text-2xl font-semibold mb-l text-text-primary text-center tracking-tight">What type of change?</h3>
                <div className="grid grid-cols-1 gap-m mb-xl">
                  {(['wet', 'dirty', 'mixed'] as DiaperType[]).map(type => (
                    <button
                      key={type}
                      onClick={() => {
                        setSelectedType(type);
                        setLogStep('details');
                      }}
                      className="p-l bg-surface-card border border-surface-divider/30 rounded-card flex items-center justify-between active:scale-[0.98] transition-all"
                    >
                      <div className="flex items-center gap-l">
                        <span className="text-3xl">
                          {type === 'wet' ? '💧' : type === 'dirty' ? '💩' : '✨'}
                        </span>
                        <div className="text-left">
                          <span className="block font-semibold text-text-primary text-lg capitalize">{type}</span>
                          <span className="text-xs text-text-secondary opacity-70">
                            {type === 'wet' ? 'Urine only' : type === 'dirty' ? 'Bowel movement' : 'Urine and bowel movement'}
                          </span>
                        </div>
                      </div>
                      <svg className="w-6 h-6 text-text-helper" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                    </button>
                  ))}
                </div>
                <Button fullWidth variant="text" onClick={resetLog}>Cancel</Button>
              </>
            ) : (
              <div className="space-y-xl overflow-y-auto max-h-[70vh] no-scrollbar pb-l">
                <header className="flex justify-between items-center mb-m">
                  <button onClick={() => setLogStep('type')} className="text-primary text-sm font-bold flex items-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                    Back
                  </button>
                  <h3 className="text-lg font-bold text-text-primary capitalize">{selectedType} Details</h3>
                  <div className="w-10"></div>
                </header>

                {(selectedType === 'dirty' || selectedType === 'mixed') && (
                  <>
                    <section>
                      <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-widest mb-m">Color</h4>
                      <div className="flex flex-wrap gap-m justify-between">
                        {(['mustard', 'brown', 'green', 'dark'] as PoopColor[]).map(c => (
                          <button
                            key={c}
                            onClick={() => setDetails(d => ({ ...d, color: c }))}
                            className={`w-14 h-14 rounded-full border-2 transition-all flex items-center justify-center ${details.color === c ? 'border-primary ring-2 ring-primary/20 scale-110' : 'border-transparent'}`}
                          >
                            <div className={`w-10 h-10 rounded-full shadow-inner ${
                              c === 'mustard' ? 'bg-[#E1AD01]' : 
                              c === 'brown' ? 'bg-[#5C4033]' : 
                              c === 'green' ? 'bg-[#4F7942]' : 'bg-[#1A1110]'
                            }`}></div>
                          </button>
                        ))}
                      </div>
                    </section>

                    <section>
                      <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-widest mb-m">Consistency</h4>
                      <div className="grid grid-cols-2 gap-s">
                        {(['seedy', 'soft', 'runny', 'firm'] as PoopConsistency[]).map(c => (
                          <button
                            key={c}
                            onClick={() => setDetails(d => ({ ...d, consistency: c }))}
                            className={`px-4 py-3 rounded-m text-sm font-medium border transition-all ${details.consistency === c ? 'bg-primary text-primary-onPrimary border-primary' : 'bg-surface-elevated border-surface-divider/50 text-text-secondary'}`}
                          >
                            {c.charAt(0).toUpperCase() + c.slice(1)}
                          </button>
                        ))}
                      </div>
                    </section>
                  </>
                )}

                {(selectedType === 'wet' || selectedType === 'mixed') && (
                  <section>
                    <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-widest mb-m">Heaviness</h4>
                    <div className="flex gap-s">
                      {(['light', 'medium', 'heavy'] as WetHeaviness[]).map(h => (
                        <button
                          key={h}
                          onClick={() => setDetails(d => ({ ...d, heaviness: h }))}
                          className={`flex-1 py-3 rounded-m text-sm font-medium border transition-all ${details.heaviness === h ? 'bg-primary text-primary-onPrimary border-primary' : 'bg-surface-elevated border-surface-divider/50 text-text-secondary'}`}
                        >
                          {h.charAt(0).toUpperCase() + h.slice(1)}
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-text-helper italic mt-s ml-1 leading-relaxed">
                      "Tracking wetness helps understand hydration patterns over time."
                    </p>
                  </section>
                )}

                <section>
                  <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-widest mb-m">Notes (Optional)</h4>
                  <textarea
                    value={details.notes || ''}
                    onChange={e => setDetails(d => ({ ...d, notes: e.target.value }))}
                    placeholder="Any specific observations?"
                    className="w-full bg-surface-input text-text-primary p-m rounded-m text-sm outline-none border border-surface-divider focus:border-primary/50 h-20 resize-none"
                  />
                </section>

                <div className="pt-m space-y-m">
                  <Button fullWidth onClick={handleSave}>Save Change</Button>
                  <Button fullWidth variant="text" onClick={resetLog}>Discard</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CareView;
