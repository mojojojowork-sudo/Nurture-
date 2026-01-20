
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserState } from '../types';
import Button from '../components/Button';

interface Props {
  state: UserState;
  onLogout: () => void;
}

type DeleteStep = 'none' | 'step1' | 'step2' | 'step3';

const ProfileSettingsView: React.FC<Props> = ({ state, onLogout }) => {
  const navigate = useNavigate();
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);
  const [deleteStep, setDeleteStep] = useState<DeleteStep>('none');
  const [infoModal, setInfoModal] = useState<{ title: string; content: string } | null>(null);
  const [feedback, setFeedback] = useState('');
  
  const baby = state.babies.find(b => b.id === state.currentBabyId) || state.babies[0];

  const handleAction = (item: string) => {
    switch (item) {
      case 'Add a Baby':
        navigate('/setup');
        break;
      case 'Delete Account':
        setDeleteStep('step1');
        break;
      case 'Privacy Policy':
        navigate('/privacy');
        break;
      case 'WHO Guidelines':
        setInfoModal({
          title: 'WHO Guidelines',
          content: 'Nurture uses the World Health Organization (WHO) Child Growth Standards and developmental milestones. These are based on extensive global research to ensure accurate tracking for children from birth to five years.'
        });
        break;
      case 'Notification Settings':
      case 'Theme Appearance':
      case (baby?.name || 'Baby Profile'):
        setInfoModal({
          title: item,
          content: `The ${item} feature is currently in preview. Customization options will be available in the next update.`
        });
        break;
      default:
        break;
    }
  };

  const sections = [
    { title: 'Profiles', items: [baby?.name || 'Baby Profile', 'Add a Baby'] },
    { title: 'Preferences', items: ['Notification Settings', 'Theme Appearance'] },
    { title: 'Information', items: ['WHO Guidelines', 'Privacy Policy'] },
    { title: 'Danger Zone', items: ['Delete Account'] }
  ];

  return (
    <div className="h-full bg-background p-xl pb-32 animate-fadeIn relative">
      <div className="flex items-center gap-l mb-xl">
        <div className="w-20 h-20 rounded-full bg-primary-container border border-primary/20 flex items-center justify-center text-primary text-3xl font-bold">
          {baby?.name?.[0] || 'B'}
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-text-primary tracking-tight">{baby?.name || 'Parent'}</h2>
          <p className="text-text-helper text-sm">Premium Member</p>
        </div>
      </div>

      <div className="space-y-xl">
        {sections.map(section => (
          <div key={section.title}>
            <h4 className="text-[10px] font-bold text-text-helper uppercase tracking-[0.2em] mb-m ml-1">{section.title}</h4>
            <div className="bg-surface-card rounded-card border border-surface-divider/20 overflow-hidden shadow-sm">
              {section.items.map((item, idx) => (
                <button 
                  key={item} 
                  onClick={() => handleAction(item)}
                  className={`w-full text-left px-l py-m flex justify-between items-center transition-all active:bg-surface-elevated ${idx !== section.items.length - 1 ? 'border-b border-surface-divider/30' : ''}`}
                >
                  <span className={`text-text-primary text-sm font-medium ${item === 'Delete Account' ? 'text-alert' : ''}`}>{item}</span>
                  <svg className="w-5 h-5 text-surface-divider" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                </button>
              ))}
            </div>
          </div>
        ))}

        <Button fullWidth variant="tonal" onClick={() => setShowLogoutDialog(true)} className="mt-xl !bg-surface-elevated">
          Sign Out
        </Button>
      </div>

      {/* Logout Confirmation */}
      {showLogoutDialog && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/90 backdrop-blur-sm p-xl">
          <div className="bg-surface-base w-full max-w-sm rounded-dialog p-xl animate-fadeIn border border-surface-divider shadow-2xl">
            <h3 className="text-2xl font-semibold mb-m text-center text-text-primary tracking-tight">Sign out?</h3>
            <p className="text-text-secondary text-center mb-xl text-sm leading-relaxed">Your data is safe and will be here when you return.</p>
            <div className="flex flex-col gap-m">
              <Button fullWidth onClick={onLogout}>Sign Out</Button>
              <Button fullWidth variant="text" onClick={() => setShowLogoutDialog(false)} className="text-text-secondary">Cancel</Button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Account Flow */}
      {deleteStep !== 'none' && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/95 backdrop-blur-md p-xl">
          <div className="bg-surface-base w-full max-w-sm rounded-dialog p-xl animate-fadeIn border border-surface-divider shadow-2xl">
            {deleteStep === 'step1' && (
              <>
                <h3 className="text-2xl font-semibold mb-m text-text-primary tracking-tight">Delete Account?</h3>
                <p className="text-text-secondary mb-xl text-sm leading-relaxed">
                  This will permanently remove all milestone history, activity progress, and profile data for <strong>{baby?.name}</strong>. 
                  <br/><br/>
                  <span className="text-alert font-medium">Note: We offer a 30-day grace period where you can restore your account by simply logging in.</span>
                </p>
                <div className="flex flex-col gap-m">
                  <Button fullWidth variant="primary" onClick={() => setDeleteStep('step2')} className="!bg-alert !text-white">Understand & Continue</Button>
                  <Button fullWidth variant="text" onClick={() => setDeleteStep('none')} className="text-text-secondary">Keep my account</Button>
                </div>
              </>
            )}

            {deleteStep === 'step2' && (
              <>
                <h3 className="text-2xl font-semibold mb-m text-text-primary tracking-tight">Help us improve</h3>
                <p className="text-text-secondary mb-m text-sm">Why are you leaving Nurture? (Optional)</p>
                <textarea 
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Tell us a little about your experience..."
                  className="w-full bg-surface-input text-text-primary p-m rounded-m mb-xl text-sm outline-none border border-surface-divider focus:border-primary/50 h-24 resize-none"
                />
                <div className="flex flex-col gap-m">
                  <Button fullWidth onClick={() => setDeleteStep('step3')}>Next Step</Button>
                  <Button fullWidth variant="text" onClick={() => setDeleteStep('none')} className="text-text-secondary">Cancel</Button>
                </div>
              </>
            )}

            {deleteStep === 'step3' && (
              <>
                <h3 className="text-2xl font-semibold mb-m text-text-primary tracking-tight">Confirm Deletion</h3>
                <p className="text-text-secondary mb-xl text-sm">
                  Please re-enter your password to confirm permanent deletion of your data.
                </p>
                <input 
                  type="password"
                  placeholder="Password"
                  className="w-full bg-surface-input text-text-primary p-4 rounded-m mb-xl outline-none border border-surface-divider focus:border-primary/50"
                />
                <div className="flex flex-col gap-m">
                  <Button fullWidth onClick={onLogout} className="!bg-alert !text-white">Delete Permanently</Button>
                  <Button fullWidth variant="text" onClick={() => setDeleteStep('none')} className="text-text-secondary">I changed my mind</Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Info Modals */}
      {infoModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm p-xl" onClick={() => setInfoModal(null)}>
          <div className="bg-surface-base w-full max-w-sm rounded-dialog p-xl animate-fadeIn border border-surface-divider shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="text-2xl font-semibold mb-m text-text-primary tracking-tight">{infoModal.title}</h3>
            <p className="text-text-secondary mb-xl text-sm leading-relaxed">{infoModal.content}</p>
            <Button fullWidth onClick={() => setInfoModal(null)}>Close</Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileSettingsView;
