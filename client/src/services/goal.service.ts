import api from './api';

export const goalService = {
  getGoals: () => api.get('/goals').then(res => res.data),
  createGoal: (data: any) => api.post('/goals', data).then(res => res.data),
  getGoalById: (id: string) => api.get(`/goals/${id}`).then(res => res.data),
  updateGoal: (id: string, data: any) => api.put(`/goals/${id}`, data).then(res => res.data),
  deleteGoal: (id: string) => api.delete(`/goals/${id}`).then(res => res.data),
  getCareerPaths: () => api.get('/goals/career-paths').then(res => res.data),
};
