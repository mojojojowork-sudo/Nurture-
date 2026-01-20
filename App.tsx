
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MilestoneStatus, UserState, BabyProfile, DiaperLog } from './types';
import SplashView from './views/SplashView';
import OnboardingView from './views/OnboardingView';
import AuthView from './views/AuthView';
import SignupView from './views/SignupView';
import ProfileSetupView from './views/ProfileSetupView';
import HomeView from './views/HomeView';
import MilestonesView from './views/MilestonesView';
import ActivitiesView from './views/ActivitiesView';
import ActivityDetailView from './views/ActivityDetailView';
import ProgressView from './views/ProgressView';
import InsightsView from './views/InsightsView';
import CareView from './views/CareView';
import ProfileSettingsView from './views/ProfileSettingsView';
import TermsView from './views/TermsView';
import PrivacyView from './views/PrivacyView';
import BottomNav from './components/BottomNav';

const STORAGE_KEY = 'nurture_app_state';

const initialState: UserState = {
  babies: [],
  milestoneProgress: {},
  completedActivities: [],
  diaperLogs: [],
  currentBabyId: undefined
};

const App: React.FC = () => {
  const [state, setState] = useState<UserState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialState;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const addBaby = (baby: BabyProfile) => {
    setState(prev => ({
      ...prev,
      babies: [...prev.babies, baby],
      currentBabyId: baby.id
    }));
  };

  const updateMilestone = (id: string, status: MilestoneStatus) => {
    setState(prev => ({
      ...prev,
      milestoneProgress: { ...prev.milestoneProgress, [id]: status }
    }));
  };

  const toggleActivity = (id: string) => {
    setState(prev => {
      const isCompleted = prev.completedActivities.includes(id);
      return {
        ...prev,
        completedActivities: isCompleted 
          ? prev.completedActivities.filter(a => a !== id)
          : [...prev.completedActivities, id]
      };
    });
  };

  const addDiaperLog = (log: DiaperLog) => {
    setState(prev => ({
      ...prev,
      diaperLogs: [log, ...prev.diaperLogs]
    }));
  };

  const deleteDiaperLog = (id: string) => {
    setState(prev => ({
      ...prev,
      diaperLogs: prev.diaperLogs.filter(l => l.id !== id)
    }));
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.hash = '#/auth';
    setState(initialState);
  };

  return (
    <HashRouter>
      <div className="flex flex-col h-screen max-w-md mx-auto bg-surface overflow-hidden shadow-2xl relative">
        <main className="flex-1 overflow-y-auto pb-20">
          <Routes>
            <Route path="/" element={<SplashView />} />
            <Route path="/onboarding" element={<OnboardingView />} />
            <Route path="/auth" element={<AuthView />} />
            <Route path="/signup" element={<SignupView />} />
            <Route path="/terms" element={<TermsView />} />
            <Route path="/privacy" element={<PrivacyView />} />
            <Route path="/setup" element={<ProfileSetupView onComplete={addBaby} />} />
            <Route path="/home" element={<HomeView state={state} setState={setState} />} />
            <Route path="/milestones" element={<MilestonesView state={state} onUpdate={updateMilestone} />} />
            <Route path="/activities" element={<ActivitiesView state={state} />} />
            <Route path="/activity/:id" element={<ActivityDetailView state={state} onToggle={toggleActivity} />} />
            <Route path="/care" element={<CareView state={state} onAddLog={addDiaperLog} onDeleteLog={deleteDiaperLog} />} />
            <Route path="/progress" element={<ProgressView state={state} />} />
            <Route path="/insights" element={<InsightsView state={state} />} />
            <Route path="/profile" element={<ProfileSettingsView state={state} onLogout={logout} />} />
          </Routes>
        </main>
        <ConditionalBottomNav />
      </div>
    </HashRouter>
  );
};

const ConditionalBottomNav: React.FC = () => {
  const location = useLocation();
  const hidePaths = ['/', '/onboarding', '/auth', '/signup', '/setup', '/splash', '/terms', '/privacy'];
  
  if (hidePaths.includes(location.pathname)) return null;
  
  return <BottomNav />;
};

export default App;
