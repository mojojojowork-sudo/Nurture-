
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const AuthView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col p-xl bg-background">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="w-20 h-20 bg-primary-container rounded-[24px] mb-l flex items-center justify-center">
          <svg className="w-12 h-12 text-primary" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
          </svg>
        </div>
        <h1 className="text-[28px] font-semibold mb-2 text-text-primary">Welcome to Nurture</h1>
        <p className="text-text-secondary text-center mb-xl">Your supportive companion in parenthood.</p>

        <div className="w-full space-y-m">
          <Button variant="tonal" fullWidth className="!bg-surface-elevated">
            <img src="https://www.gstatic.com/images/branding/product/1x/gsa_512dp.png" className="w-5 h-5" alt="Google" />
            Continue with Google
          </Button>
          <Button variant="tonal" fullWidth className="!bg-surface-elevated">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="2" width="12" height="20" rx="2" ry="2"></rect>
              <line x1="12" y1="18" x2="12.01" y2="18"></line>
            </svg>
            Continue with Apple
          </Button>
          
          <div className="flex items-center gap-m py-s">
            <div className="flex-1 h-[1px] bg-surface-divider/30"></div>
            <span className="text-text-helper text-xs font-medium uppercase tracking-wider">or</span>
            <div className="flex-1 h-[1px] bg-surface-divider/30"></div>
          </div>

          <Button variant="primary" fullWidth onClick={() => navigate('/signup')}>
            Continue with Email
          </Button>
        </div>
      </div>

      <p className="text-center text-xs text-text-helper mt-xl leading-relaxed">
        By continuing, you agree to our <span className="text-primary cursor-pointer hover:underline" onClick={() => navigate('/terms')}>Terms of Service</span> and <span className="text-primary cursor-pointer hover:underline" onClick={() => navigate('/privacy')}>Privacy Policy</span>.
      </p>
    </div>
  );
};

export default AuthView;
