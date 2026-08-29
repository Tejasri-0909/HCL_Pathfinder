import api from './api';

export const userService = {
  getUsers: (params?: any) => api.get('/users', { params }).then(res => res.data),
  getUserById: (id: string) => api.get(`/users/${id}`).then(res => res.data),
  updateUser: (id: string, data: any) => api.put(`/users/${id}`, data).then(res => res.data),
  deleteUser: (id: string) => api.delete(`/users/${id}`).then(res => res.data),
};
