import api from './api';

export const aiService = {
  chat: (message: string) => api.post('/ai/chat', { message }).then(res => res.data),
  getHistory: () => api.get('/ai/history').then(res => res.data),
  clearHistory: () => api.delete('/ai/history').then(res => res.data),
};
