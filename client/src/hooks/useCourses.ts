import { useQuery } from '@tanstack/react-query';
import { courseService } from '@/services/course.service';

export const useCourses = (params?: any) => {
  return useQuery({
    queryKey: ['courses', params],
    queryFn: () => courseService.getCourses(params),
  });
};

export const useCourse = (id: string) => {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () => courseService.getCourseById(id),
    enabled: !!id,
  });
};

export const useSearchCourses = (query: string) => {
  return useQuery({
    queryKey: ['courses', 'search', query],
    queryFn: () => courseService.searchCourses(query),
    enabled: !!query,
  });
};
