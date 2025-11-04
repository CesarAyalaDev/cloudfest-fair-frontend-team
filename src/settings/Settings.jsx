import { useState, useEffect } from 'react';
import SettingsForm from './components/SettingsForm';

const Settings = () => {
  const [settings, setSettings] = useState({
    patchstackApiKey: '',
    aspireCloudUrl: 'http://aspirecloud:80',
    policyMode: 'monitor',
    minSeverity: 'low',
    scanFrequency: 'manual',
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      // TODO: Replace with actual AJAX call to WordPress backend
      // const response = await fetchSettings();
      // setSettings(response.data);

      console.log('Loading settings...');
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const handleSave = async (newSettings) => {
    setSaving(true);

    try {
      // TODO: Replace with actual AJAX call to WordPress backend
      // await saveSettings(newSettings);

      console.log('Saving settings:', newSettings);
      setSettings(newSettings);

      // Simulate save
      await new Promise(resolve => setTimeout(resolve, 1000));

      showNotice('Settings saved successfully!', 'success');
    } catch (error) {
      console.error('Error saving settings:', error);
      showNotice('Failed to save settings. Please try again.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const showNotice = (message, type = 'info') => {
    // Use WordPress admin notices
    const noticeDiv = document.createElement('div');
    noticeDiv.className = `notice notice-${type} is-dismissible`;
    noticeDiv.innerHTML = `<p>${message}</p>`;

    const heading = document.querySelector('.wrap h1');
    if (heading) {
      heading.after(noticeDiv);

      // Auto-dismiss after 5 seconds
      setTimeout(() => {
        noticeDiv.remove();
      }, 5000);
    }
  };

  return (
    <div className="fair-security-settings-app">
      <SettingsForm
        settings={settings}
        onSave={handleSave}
        saving={saving}
      />
    </div>
  );
};

export default Settings;
