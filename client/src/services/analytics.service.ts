import api from './api';

export const analyticsService = {
  getPopularCourses: () => api.get('/analytics/courses/popular').then(res => res.data),
  getTrendingSkills: () => api.get('/analytics/skills/trending').then(res => res.data),
  getOverview: () => api.get('/analytics/overview').then(res => res.data),
  getLearnerAnalytics: (id: string) => api.get(`/analytics/learner/${id}`).then(res => res.data),
};
