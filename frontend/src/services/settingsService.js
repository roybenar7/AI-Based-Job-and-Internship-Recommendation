const KEY = 'cc_settings';
export const defaults = { contact: 'Email', visible: true, emails: true, jobAlerts: true, statusAlerts: true, largeText: false, compact: false };

export function loadSettings() {
  try { return { ...defaults, ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return defaults; }
}
export function saveSettings(settings) {
  try { localStorage.setItem(KEY, JSON.stringify(settings)); return true; }
  catch { return false; }
}
// CSS in profile.css reacts to these attributes.
export function applyDisplay({ largeText, compact }) {
  document.documentElement.dataset.large = largeText;
  document.documentElement.dataset.compact = compact;
}
