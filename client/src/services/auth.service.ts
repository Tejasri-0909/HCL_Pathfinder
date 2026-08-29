import api from './api';

export const authService = {
  login: (data: any) => api.post('/auth/login', data).then(res => res.data),
  register: (data: any) => api.post('/auth/register', data).then(res => res.data),
  logout: () => api.post('/auth/logout').then(res => res.data),
  refreshToken: () => api.post('/auth/refresh').then(res => res.data),
  getMe: () => api.get('/auth/me').then(res => res.data),
  changePassword: (data: any) => api.put('/auth/change-password', data).then(res => res.data),
};
