import api from './api';

export const projectService = {
  getProjects: (params?: any) => api.get('/projects', { params }).then((res) => res.data),
  getProjectById: (id: string) => api.get(`/projects/${id}`).then((res) => res.data),
  startProject: (id: string) => api.post(`/projects/${id}/start`).then((res) => res.data),
};
