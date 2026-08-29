import api from './api';

export const courseService = {
  getCourses: (params?: any) => api.get('/courses', { params }).then(res => res.data),
  getCourseById: (id: string) => api.get(`/courses/${id}`).then(res => res.data),
  searchCourses: (query: string) => api.get('/courses/search', { params: { q: query } }).then(res => res.data),
  getCoursePrerequisites: (id: string) => api.get(`/courses/${id}/prerequisites`).then(res => res.data),
};
