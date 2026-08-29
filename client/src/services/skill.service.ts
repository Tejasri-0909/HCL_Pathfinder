import api from './api';

export const skillService = {
  getSkills: (params?: any) => api.get('/skills', { params }).then(res => res.data),
  getSkillById: (id: string) => api.get(`/skills/${id}`).then(res => res.data),
  getSkillCategories: () => api.get('/skills/categories').then(res => res.data),
  assessSkills: (data: any) => api.post('/skills/assess', data).then(res => res.data),
  getSkillGapAnalysis: () => api.get('/skills/gap-analysis').then(res => res.data),
};
