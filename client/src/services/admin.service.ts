import api from './api';

export const adminService = {
  getUsers: () => api.get('/admin/users').then(res => res.data),
  getAnalytics: () => api.get('/admin/analytics').then(res => res.data),
  addCourse: (data: any) => api.post('/admin/courses', data).then(res => res.data),
  updateCourse: (id: string, data: any) => api.put(`/admin/courses/${id}`, data).then(res => res.data),
  deleteCourse: (id: string) => api.delete(`/admin/courses/${id}`).then(res => res.data),
  runSeed: () => api.post('/admin/seed').then(res => res.data),
};
