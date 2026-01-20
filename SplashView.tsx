
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const SplashView: React.FC = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/onboarding');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-background p-xl">
      <div className="relative">
        <div className="w-48 h-48 bg-surface-card rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(242,201,76,0.05)] mb-xl animate-fadeIn">
          <svg viewBox="0 0 200 200" className="w-40 h-40">
            <defs>
              <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{stopColor: '#F2C94C', stopOpacity: 0.8}} />
                <stop offset="100%" style={{stopColor: '#F2C94C', stopOpacity: 0.2}} />
              </linearGradient>
            </defs>
             <circle cx="100" cy="80" r="40" fill="url(#grad)" />
             <circle cx="120" cy="130" r="25" fill="#6FCF97" opacity="0.6" />
             <path d="M60,150 Q100,120 140,150" stroke="#F2C94C" strokeWidth="8" fill="none" strokeLinecap="round" />
          </svg>
        </div>
      </div>
      <h1 className="text-[32px] font-semibold text-text-primary tracking-tight mb-2">Nurture</h1>
      <p className="text-text-secondary text-lg">Growth with Love</p>
    </div>
  );
};

export default SplashView;
