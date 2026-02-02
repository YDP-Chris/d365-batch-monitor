import { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { D365Settings } from './types/BatchJob';
import { storage } from './services/storage';

function App() {
  const [settings, setSettings] = useState<D365Settings | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    // Load saved settings on app start
    const savedSettings = storage.loadSettings();
    if (savedSettings) {
      setSettings(savedSettings);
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