import api from './api';

export const recommendationService = {
  getRecommendations: () => api.get('/recommendations').then(res => res.data),
  generateRecommendations: () => api.post('/recommendations/generate').then(res => res.data),
  explainRecommendation: (id: string) => api.get(`/recommendations/${id}/explain`).then(res => res.data),
  dismissRecommendation: (id: string) => api.put(`/recommendations/${id}/dismiss`).then(res => res.data),
  acceptRecommendation: (id: string) => api.put(`/recommendations/${id}/accept`).then(res => res.data),
};
