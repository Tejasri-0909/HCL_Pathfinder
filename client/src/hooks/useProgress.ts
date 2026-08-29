import { useQuery } from '@tanstack/react-query';
import { progressService } from '@/services/progress.service';

export const useProgress = () => {
  return useQuery({
    queryKey: ['progress'],
    queryFn: progressService.getProgress,
  });
};

export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['progress', 'stats'],
    queryFn: progressService.getDashboardStats,
  });
};

export const useStreak = () => {
  return useQuery({
    queryKey: ['progress', 'streak'],
    queryFn: progressService.getStreak,
  });
};
