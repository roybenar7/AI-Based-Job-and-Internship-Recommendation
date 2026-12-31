import { apiRequest } from './api.js';

// Not used by the pages yet: connect these when the backend is ready.
export const register = (details) => apiRequest('/auth/register', { method: 'POST', body: details });
export const login = (email, password) => apiRequest('/auth/login', { method: 'POST', body: { email, password } });
export const requestPasswordReset = (email) => apiRequest('/auth/forgot-password', { method: 'POST', body: { email } });
