import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';
import Field from '../components/forms/Field.jsx';
import { loadSettings, saveSettings, applyDisplay } from '../services/settingsService.js';

export default function Settings() {
  const [settings, setSettings] = useState(loadSettings);
  const [message, setMessage] = useState('');
  const { theme, toggleTheme } = useTheme();
  const ThemeIcon = theme === 'dark' ? Moon : Sun;

  function change(key, value) {
    setSettings({ ...settings, [key]: value });
    setMessage('You have unsaved changes.');
  }

  function save(e) {
    e.preventDefault();
    applyDisplay(settings);
    setMessage(saveSettings(settings) ? 'Settings saved.' : 'Applied for now, but the browser blocked saving.');
  }

  const toggle = (key, label, disabled = false) => (
    <label className="toggle">
      {label}
      <input type="checkbox" role="switch" checked={settings[key]} disabled={disabled} onChange={(e) => change(key, e.target.checked)} />
    </label>
  );

  return (
    <form onSubmit={save}>
      <h1>Settings</h1>
      <fieldset className="card">
        <legend>Account</legend>
        <Field label="Preferred contact method" name="contact" options={['Email', 'Phone']} value={settings.contact} onChange={(e) => change('contact', e.target.value)} />
        {toggle('visible', 'Show my profile to recruiters')}
      </fieldset>
      <fieldset className="card">
        <legend>Notifications</legend>
        {toggle('emails', 'Email notifications')}
        {toggle('jobAlerts', 'New job alerts', !settings.emails)}
        {toggle('statusAlerts', 'Application status updates', !settings.emails)}
      </fieldset>
      <fieldset className="card">
        <legend>Display</legend>
        <label className="toggle theme-row">
          <span><ThemeIcon size={18} /> Dark mode</span>
          <input type="checkbox" role="switch" checked={theme === 'dark'} onChange={toggleTheme} />
        </label>
        <p className="muted theme-row">The theme changes straight away, without saving.</p>
        {toggle('largeText', 'Larger text')}
        {toggle('compact', 'Compact cards')}
      </fieldset>
      <button className="btn" type="submit">Save settings</button>
      <p role="status">{message}</p>
      <p className="muted">Demo: preferences stay in this browser. No emails are sent.</p>
    </form>
  );
}
