
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const SignupView: React.FC = () => {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="p-xl h-full flex flex-col bg-background">
      <button onClick={() => navigate(-1)} className="mb-l self-start p-2 -ml-2 text-primary transition-all active:scale-90">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
      </button>

      <h2 className="text-[32px] font-semibold mb-xl text-text-primary tracking-tight">Create account</h2>

      <div className="space-y-l flex-1">
        <div className="space-y-s">
          <label className="text-xs font-semibold text-text-helper uppercase tracking-widest ml-1">Email Address</label>
          <input 
            type="email" 
            placeholder="name@example.com"
            className="w-full bg-surface-input text-text-primary p-4 rounded-m focus:ring-2 ring-primary/20 transition-all outline-none border border-surface-divider/50"
          />
        </div>

        <div className="space-y-s relative">
          <label className="text-xs font-semibold text-text-helper uppercase tracking-widest ml-1">Password</label>
          <input 
            type={showPass ? 'text' : 'password'} 
            placeholder="At least 8 characters"
            className="w-full bg-surface-input text-text-primary p-4 rounded-m focus:ring-2 ring-primary/20 transition-all outline-none border border-surface-divider/50"
          />
          <button 
            className="absolute right-4 bottom-4 text-primary text-xs font-bold uppercase tracking-wider"
            onClick={() => setShowPass(!showPass)}
          >
            {showPass ? 'Hide' : 'Show'}
          </button>
        </div>

        <label className="flex items-start gap-m cursor-pointer mt-xl p-s">
          <input type="checkbox" className="mt-1 w-5 h-5 accent-primary rounded-s bg-surface-input" />
          <span className="text-sm text-text-secondary leading-relaxed">I agree to the <span className="text-primary cursor-pointer hover:underline" onClick={() => navigate('/terms')}>Terms</span> and wish to receive gentle parenting guidance.</span>
        </label>
      </div>

      <Button fullWidth className="mt-xl" onClick={() => navigate('/setup')}>
        Create Account
      </Button>
    </div>
  );
};

export default SignupView;
