
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const OnboardingView: React.FC = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const steps = [
    {
      title: "Track your baby's growth with confidence",
      text: "Monthly milestones aligned with WHO guidance for every stage of development.",
      illustration: (
        <svg viewBox="0 0 200 120" className="w-full h-48 opacity-80">
          <line x1="20" y1="100" x2="180" y2="100" stroke="#343844" strokeWidth="2" strokeDasharray="8 8" />
          <circle cx="40" cy="90" r="10" fill="#F2C94C" />
          <circle cx="100" cy="60" r="12" fill="#F2C94C" />
          <circle cx="160" cy="30" r="15" fill="#F2C94C" />
        </svg>
      )
    },
    {
      title: "Every baby grows at their own pace",
      text: "No comparisons. No pressure. We focus on individual progress and reassurance.",
      illustration: (
        <svg viewBox="0 0 200 120" className="w-full h-48 opacity-80">
          <circle cx="60" cy="60" r="30" fill="#6FCF97" opacity="0.1" />
          <circle cx="100" cy="60" r="30" fill="#F2C94C" opacity="0.1" />
          <circle cx="140" cy="60" r="30" fill="#6FCF97" opacity="0.1" />
        </svg>
      )
    },
    {
      title: "Everything you need in one place",
      text: "Discover monthly milestones, play-based activities, and personalized insights.",
      features: [
        { label: 'Monthly Milestones', icon: '👶' },
        { label: 'Play-based Activities', icon: '🎨' },
        { label: 'Progress Tracking', icon: '📈' }
      ]
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      navigate('/auth');
    }
  };

  const current = steps[step];

  return (
    <div className="h-full flex flex-col bg-background p-xl transition-all duration-300 animate-fadeIn">
      <div className="flex-1 flex flex-col justify-center items-center text-center">
        {current.illustration && (
          <div className="mb-xl w-full">
            {current.illustration}
          </div>
        )}

        {current.features && (
          <div className="space-y-m mb-xl w-full">
            {current.features.map(f => (
              <div key={f.label} className="bg-surface-card p-m rounded-card shadow-sm flex items-center gap-m border border-surface-divider/20">
                <span className="text-2xl">{f.icon}</span>
                <span className="font-semibold text-text-primary">{f.label}</span>
              </div>
            ))}
          </div>
        )}

        <h2 className="text-[28px] font-semibold text-text-primary mb-m leading-tight">
          {current.title}
        </h2>
        <p className="text-base text-text-secondary leading-relaxed">
          {current.text}
        </p>
      </div>

      <div className="flex flex-col items-center gap-xl">
        <div className="flex gap-2">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-primary' : 'w-2 bg-surface-divider'}`} 
            />
          ))}
        </div>
        <Button fullWidth onClick={handleNext}>
          {step === steps.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default OnboardingView;
