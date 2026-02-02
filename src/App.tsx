import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { LandingPage } from './components/LandingPage';
import { D365Settings } from './types/BatchJob';
import { storage } from './services/storage';

type ViewState = 'landing' | 'dashboard';

const LANDING_SEEN_KEY = 'pulsewatch_landing_seen';

function App() {
  const [settings, setSettings] = useState<D365Settings | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [view, setView] = useState<ViewState>('landing');

  useEffect(() => {
    // Load saved settings on app start
    const savedSettings = storage.loadSettings();
    if (savedSettings) {
      setSettings(savedSettings);
    }

    // Check if user has seen the landing page before
    const hasSeenLanding = localStorage.getItem(LANDING_SEEN_KEY);
    if (hasSeenLanding === 'true' || savedSettings?.isConnected) {
      setView('dashboard');
    }
  }, []);

  const handleSettingsSaved = (newSettings: D365Settings) => {
    setSettings(newSettings);
  };

  const openSettings = () => {
    setIsSettingsOpen(true);
  };

  const closeSettings = () => {
    setIsSettingsOpen(false);
  };

  const handleGetStarted = () => {
    localStorage.setItem(LANDING_SEEN_KEY, 'true');
    setView('dashboard');
    // Open settings modal so user can connect
    setIsSettingsOpen(true);
  };

  if (view === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} />;
  }

  return (
    <div className="App">
      <Dashboard
        settings={settings}
        onOpenSettings={openSettings}
      />

      <Settings
        isOpen={isSettingsOpen}
        onClose={closeSettings}
        onSettingsSaved={handleSettingsSaved}
      />
    </div>
  );
}

export default App;