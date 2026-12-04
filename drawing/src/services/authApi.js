import { apiRequest } from './apiClient.js';

export const authApi = {
  registerArtist(data) {
    return apiRequest('/api/auth/artists/register', {
      method: 'POST',
      body: data,
    });
  },

  verifyEmail(email, code) {
    return apiRequest('/api/auth/artists/verify-email', {
      method: 'POST',
      body: { email, code },
    });
  },

  resendCode(email) {
    return apiRequest('/api/auth/artists/resend-code', {
      method: 'POST',
      body: { email },
    });
  },

  requestLoginCode(email) {
    return apiRequest('/api/auth/artists/login/request-code', {
      method: 'POST',
      body: { email },
    });
  },

  verifyLoginCode(email, code) {
    return apiRequest('/api/auth/artists/login/verify-code', {
      method: 'POST',
      body: { email, code },
    });
  },

  getProfile(token) {
    return apiRequest('/api/auth/me', { token });
  },
};
