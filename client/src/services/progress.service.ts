import api from './api';

export const progressService = {
  getProgress: () => api.get('/progress').then(res => res.data),
  logProgress: (data: any) => api.post('/progress', data).then(res => res.data),
  createProgress: (data: any) => api.post('/progress', data).then(res => res.data),
  updateProgress: (id: string, data: any) => api.put(`/progress/${id}`, data).then(res => res.data),
  getDashboardStats: () => api.get('/progress/dashboard').then(res => res.data),
  getStreak: () => api.get('/progress/streak').then(res => res.data),
};
