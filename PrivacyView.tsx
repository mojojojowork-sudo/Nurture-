
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyView: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full bg-background flex flex-col animate-fadeIn">
      <header className="p-xl flex items-center gap-m bg-background/80 backdrop-blur-md sticky top-0 z-30 border-b border-surface-divider">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-primary active:scale-90 transition-all">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
        </button>
        <h2 className="text-xl font-semibold text-text-primary">Privacy Policy</h2>
      </header>

      <div className="p-xl flex-1 overflow-y-auto space-y-l pb-xl">
        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">1. Information We Collect</h3>
          <p className="text-text-secondary leading-relaxed">
            We collect information you provide directly to us, such as when you create or modify your account, add a baby profile, or interact with milestone tracking. This may include your email address, your baby's name, and their date of birth.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">2. How We Use Information</h3>
          <p className="text-text-secondary leading-relaxed">
            We use the information we collect to provide, maintain, and improve our services, such as to personalize developmental milestones based on your baby's age and to provide relevant play-based activities.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">3. Data Security</h3>
          <div className="p-l bg-secondary-container/10 border border-secondary/20 rounded-card">
            <p className="text-text-secondary leading-relaxed">
              We take the security of your baby's data very seriously. We implement a variety of security measures to maintain the safety of your personal information, including encryption and secure server environments.
            </p>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">4. Children's Privacy</h3>
          <p className="text-text-secondary leading-relaxed">
            Nurture is intended for use by parents and guardians. We do not knowingly collect personal information directly from children under 13. All data related to a child must be provided by a parent or legal guardian.
          </p>
        </section>

        <section>
          <h3 className="text-lg font-semibold text-text-primary mb-m">5. Your Rights</h3>
          <p className="text-text-secondary leading-relaxed">
            You have the right to access, correct, or delete your personal data. You can manage most of your data directly through the Profile settings in the app. If you delete your account, we will remove your personal data from our active databases within 30 days.
          </p>
        </section>

        <section className="text-xs text-text-helper pt-xl">
          Last updated: October 2023
        </section>
      </div>
    </div>
  );
};

export default PrivacyView;
