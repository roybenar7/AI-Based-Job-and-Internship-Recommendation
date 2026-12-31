import { apiRequest } from './api.js';
import { internships } from '../data/sampleInternships.js';
import { jobs } from '../data/sampleJobs.js';
import { sampleApplications } from '../data/sampleApplications.js';

const KEY = 'cc_applications';

// Sample data for now. Later, return apiRequest('/internships') or apiRequest('/jobs').
export async function getListings(type) {
  return type === 'internship' ? internships : jobs;
}
export function loadApplications() {
  try { return JSON.parse(localStorage.getItem(KEY)) || sampleApplications; }
  catch { return sampleApplications; }
}
export function addApplication({ id, role, company }) {
  const list = [{ id, role, company, date: new Date().toLocaleDateString('en-CA'), status: 'Pending' }, ...loadApplications()];
  try { localStorage.setItem(KEY, JSON.stringify(list)); return list; }
  catch { return null; }
}

export const submitApplication = (listingId, note) => apiRequest('/applications', { method: 'POST', body: { listingId, note } });
