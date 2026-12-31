import { apiRequest } from './api.js';
import { defaultProfile } from '../data/sampleStudents.js';

const KEY = 'cc_profile';

// Demo storage in this browser. Swap for the API functions below later.
export function loadProfile() {
  try { return { ...defaultProfile, ...JSON.parse(localStorage.getItem(KEY)) }; }
  catch { return defaultProfile; }
}
export function saveProfile(profile) {
  try { localStorage.setItem(KEY, JSON.stringify(profile)); return true; }
  catch { return false; }
}

export const fetchProfile = () => apiRequest('/students/me');
export const updateProfile = (profile) => apiRequest('/students/me', { method: 'PUT', body: profile });
