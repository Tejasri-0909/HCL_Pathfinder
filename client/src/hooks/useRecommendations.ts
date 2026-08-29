import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { recommendationService } from '@/services/recommendation.service';

export const useRecommendations = () => {
  return useQuery({
    queryKey: ['recommendations'],
    queryFn: recommendationService.getRecommendations,
  });
};

export const useGenerateRecommendations = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: recommendationService.generateRecommendations,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recommendations'] });
    },
  });
};

export const useExplainRecommendation = (id: string) => {
  return useQuery({
    queryKey: ['recommendations', id, 'explain'],
    queryFn: () => recommendationService.explainRecommendation(id),
    enabled: !!id,
  });
};
