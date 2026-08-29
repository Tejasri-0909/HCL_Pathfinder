import api from './api';

export const feedbackService = {
  submitFeedback: (data: any) => api.post('/feedback', data).then(res => res.data),
  getFeedbackHistory: () => api.get('/feedback/history').then(res => res.data),
};
