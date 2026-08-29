import api from './api';

export const pathService = {
  getLearningPaths: () => api.get('/learning-paths').then(res => res.data),
  generatePath: (data?: any) => api.post('/learning-paths/generate', data).then(res => res.data),
  getPathById: (id: string) => api.get(`/learning-paths/${id}`).then(res => res.data),
  updatePath: (id: string, data: any) => api.put(`/learning-paths/${id}`, data).then(res => res.data),
  deletePath: (id: string) => api.delete(`/learning-paths/${id}`).then(res => res.data),
  updateNodeStatus: (pathId: string, nodeId: string, status: string) => api.put(`/learning-paths/${pathId}/nodes/${nodeId}/status`, { status }).then(res => res.data),
  regeneratePath: (id: string) => api.post(`/learning-paths/${id}/regenerate`).then(res => res.data),
};
