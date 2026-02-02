import { D365Settings } from '../types/BatchJob';

const SETTINGS_KEY = 'd365-batch-monitor-settings';

export const storage = {
  saveSettings(settings: D365Settings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
      console.error('Failed to save settings:', error);
      throw new Error('Failed to save settings to localStorage');
    }
  },

  loadSettings(): D365Settings | null {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      if (!stored) return null;

      const settings = JSON.parse(stored);
      return {
        ...settings,
        lastConnected: settings.lastConnected ? new Date(settings.lastConnected) : undefined
      };
    } catch (error) {
      console.error('Failed to load settings:', error);
      return null;
    }
  },

  clearSettings(): void {
    try {
      localStorage.removeItem(SETTINGS_KEY);
    } catch (error) {
      console.error('Failed to clear settings:', error);
    }
  }
};