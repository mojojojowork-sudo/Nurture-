
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TermsView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-background flex flex-col animate-fadeIn">
      <header className="p-xl flex items-center gap-m bg-background/80 backdrop-blur-md sticky top-0 z-30 border-b border-surface-divider">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-primary active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-xl font-semibold text-text-primary">Terms of Service</h2>
      </header>

      <div className="p-xl flex-1 overflow-y-auto space-y-l pb-xl">
        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">1. Acceptance of Terms</h3>
          <p className="text-text-secondary leading-relaxed">
            By accessing and using Nurture, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the application. These terms apply to all visitors, users, and others who access or use the Service.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">2. Medical Disclaimer</h3>
          <div className="p-l bg-primary-container/10 border border-primary/20 rounded-card">
            <p className="text-text-secondary leading-relaxed italic">
              Nurture is for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your pediatrician or other qualified health provider with any questions you may have regarding a medical condition or your baby's development.
            </p>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">3. User Accounts</h3>
          <p className="text-text-secondary leading-relaxed">
            When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">4. Content & Ownership</h3>
          <p className="text-text-secondary leading-relaxed">
            You retain all your rights to any content you submit, post or display on or through the Service. By submitting, posting or displaying Content on or through the Service, you grant us a worldwide, non-exclusive, royalty-free license to use, copy, reproduce, and process such Content solely to provide and improve the Service for you.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">5. Termination</h3>
          <p className="text-text-secondary leading-relaxed">
            We may terminate or suspend your account immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the Service will immediately cease.
          </p>
        </section>

        <section className="text-xs text-text-helper pt-xl">
          Last updated: October 2023
        </section>
      </div>
    </div>
  );
};

export default TermsView;
