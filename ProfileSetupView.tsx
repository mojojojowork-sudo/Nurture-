
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import { BabyProfile } from '../types';

interface Props {
  onComplete: (baby: BabyProfile) => void;
}

const ProfileSetupView: React.FC<Props> = ({ onComplete }) => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [isPreterm, setIsPreterm] = useState(false);
  const [weeksEarly, setWeeksEarly] = useState('');

  const handleSubmit = () => {
    if (!dob) {
      alert("Date of birth is needed to track milestones accurately.");
      return;
    }
    
    const newBaby: BabyProfile = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'Baby',
      dob,
      isPreterm,
      weeksEarly: isPreterm ? parseInt(weeksEarly) : undefined
    };
    
    onComplete(newBaby);
    navigate('/home');
  };

  return (
    <div className="p-xl min-h-full flex flex-col bg-background animate-fadeIn overflow-x-hidden">
      <header className="mb-xl">
        <h2 className="text-[32px] font-semibold text-text-primary tracking-tight leading-tight">About your baby</h2>
        <p className="text-text-secondary mt-2">Personalize milestones and guidance for your little one.</p>
      </header>

      <div className="space-y-l flex-1 min-w-0">
        {/* Name Input */}
        <div className="space-y-s">
          <label className="block text-xs font-semibold text-text-helper uppercase tracking-widest ml-1">Baby's Name (Optional)</label>
          <input 
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Aarav"
            className="block w-full min-w-0 bg-surface-input text-text-primary p-4 rounded-m focus:ring-2 ring-primary/20 transition-all outline-none border border-surface-divider/50"
          />
        </div>

        {/* Date of Birth Input - Fixed to prevent screen overflow */}
        <div className="space-y-s">
          <label className="block text-xs font-semibold text-text-helper uppercase tracking-widest ml-1">Date of Birth</label>
          <input 
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="block w-full min-w-0 bg-surface-input text-text-primary p-4 rounded-m focus:ring-2 ring-primary/20 transition-all outline-none border border-surface-divider/50 appearance-none"
            style={{ colorScheme: 'dark' }}
          />
          <p className="text-[11px] text-text-helper italic mt-s ml-1 flex items-start gap-1">
            <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            <span>We use this to align with WHO development standards.</span>
          </p>
        </div>

        {/* Preterm Toggle Card */}
        <div className="p-l bg-surface-card rounded-card border border-surface-divider/20 flex items-center justify-between shadow-sm transition-all">
          <div className="pr-m">
            <h4 className="font-semibold text-text-primary">Born preterm?</h4>
            <p className="text-xs text-text-secondary mt-1 opacity-80">Adjusts milestones for corrected age.</p>
          </div>
          <button 
            onClick={() => setIsPreterm(!isPreterm)}
            className={`w-14 h-8 rounded-full transition-all relative flex-shrink-0 ${isPreterm ? 'bg-primary' : 'bg-surface-divider'}`}
            aria-label="Toggle preterm birth"
          >
            <div className={`absolute top-1 bg-white w-6 h-6 rounded-full transition-all shadow-md ${isPreterm ? 'left-7' : 'left-1'}`}></div>
          </button>
        </div>

        {/* Preterm details input */}
        {isPreterm && (
          <div className="space-y-s animate-fadeIn">
            <label className="block text-xs font-semibold text-text-helper uppercase tracking-widest ml-1">How many weeks early?</label>
            <input 
              type="number"
              value={weeksEarly}
              onChange={(e) => setWeeksEarly(e.target.value)}
              placeholder="e.g. 3"
              className="block w-full min-w-0 bg-surface-input text-text-primary p-4 rounded-m focus:ring-2 ring-primary/20 transition-all outline-none border border-surface-divider/50"
            />
          </div>
        )}
      </div>

      <div className="mt-xl pb-l">
        <Button fullWidth onClick={handleSubmit}>
          Create Baby Profile
        </Button>
        <p className="text-[10px] text-text-helper text-center mt-m uppercase tracking-widest font-medium">
          You can add more profiles later in settings
        </p>
      </div>
    </div>
  );
};

export default ProfileSetupView;
