import api from './api';

export const assessmentService = {
  getAssessments: () => api.get('/assessments').then(res => res.data),
  submitAssessment: (data: any) => api.post('/assessments', data).then(res => res.data),
  getMilestones: () => api.get('/assessments/milestones').then(res => res.data),
  getAssessmentById: (id: string) => api.get(`/assessments/${id}`).then(res => res.data),
};
