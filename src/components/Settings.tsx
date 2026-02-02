import React, { useState, useEffect } from 'react';
import { D365Settings } from '../types/BatchJob';
import { d365Api } from '../services/d365Api';
import { storage } from '../services/storage';

interface SettingsProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsSaved: (settings: D365Settings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ isOpen, onClose, onSettingsSaved }) => {
  const [formData, setFormData] = useState<D365Settings>({
    environmentUrl: '',
    username: '',
    authToken: '',
    isConnected: false
  });
  const [isTestingConnection, setIsTestingConnection] = useState(false);
  const [connectionTestResult, setConnectionTestResult] = useState<'success' | 'error' | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const savedSettings = storage.loadSettings();
      if (savedSettings) {
        setFormData(savedSettings);
      }
    }
  }, [isOpen]);

  const handleInputChange = (field: keyof D365Settings, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setConnectionTestResult(null);
  };

  const testConnection = async () => {
    if (!formData.environmentUrl || !formData.authToken) {
      alert('Please fill in all required fields');
      return;
    }

    setIsTestingConnection(true);
    setConnectionTestResult(null);

    try {
      const isConnected = await d365Api.testConnection(formData);
      setConnectionTestResult(isConnected ? 'success' : 'error');
    } catch (error) {
      setConnectionTestResult('error');
    } finally {
      setIsTestingConnection(false);
    }
  };

  const saveSettings = async () => {
    if (connectionTestResult !== 'success') {
      alert('Please test the connection successfully before saving');
      return;
    }

    setIsSaving(true);
    try {
      const settingsToSave: D365Settings = {
        ...formData,
        isConnected: true,
        lastConnected: new Date()
      };

      storage.saveSettings(settingsToSave);
      onSettingsSaved(settingsToSave);
      onClose();
    } catch (error) {
      alert('Failed to save settings');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">D365 Connection Settings</h2>
          <p className="text-sm text-gray-600 mt-1">Configure your D365 environment connection</p>
        </div>

        <div className="px-6 py-4 space-y-4">
          <div>
            <label htmlFor="environmentUrl" className="block text-sm font-medium text-gray-700 mb-1">
              Environment URL *
            </label>
            <input
              id="environmentUrl"
              type="url"
              value={formData.environmentUrl}
              onChange={(e) => handleInputChange('environmentUrl', e.target.value)}
              placeholder="https://yourenvironment.operations.dynamics.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">Your D365 Finance & Operations environment URL</p>
          </div>

          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              placeholder="user@company.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="authToken" className="block text-sm font-medium text-gray-700 mb-1">
              Access Token *
            </label>
            <input
              id="authToken"
              type="password"
              value={formData.authToken}
              onChange={(e) => handleInputChange('authToken', e.target.value)}
              placeholder="Bearer token for API access"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">OAuth bearer token or service account credentials</p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={testConnection}
              disabled={isTestingConnection || !formData.environmentUrl || !formData.authToken}
              className="btn-secondary flex-1"
            >
              {isTestingConnection ? 'Testing...' : 'Test Connection'}
            </button>

            {connectionTestResult && (
              <div className={`flex-shrink-0 ${connectionTestResult === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {connectionTestResult === 'success' ? '✓ Connected' : '✗ Failed'}
              </div>
            )}
          </div>

          {connectionTestResult === 'error' && (
            <div className="p-3 bg-red-50 rounded-lg text-sm text-red-700">
              Connection failed. Please verify your URL and credentials are correct.
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex justify-between">
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={saveSettings}
            disabled={connectionTestResult !== 'success' || isSaving}
            className="btn-primary"
          >
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>

        <div className="px-6 py-4 bg-gray-50 rounded-b-lg">
          <h3 className="text-sm font-medium text-gray-900 mb-2">Security Note</h3>
          <p className="text-xs text-gray-600">
            Credentials are stored locally in your browser only. They are not transmitted to any external servers
            except your D365 environment for authentication.
          </p>
        </div>
      </div>
    </div>
  );
};