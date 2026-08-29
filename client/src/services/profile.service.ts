import api from './api';

export const profileService = {
  getProfile: () => api.get('/profile').then(res => res.data),
  updateProfile: (data: any) => api.put('/profile', data).then(res => res.data),
  updateSkills: (skills: any) => api.put('/profile/skills', { skills }).then(res => res.data),
  getProfileSummary: () => api.get('/profile/summary').then(res => res.data),
};
