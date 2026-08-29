import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { pathService } from '@/services/path.service';

export const useLearningPaths = () => {
  return useQuery({
    queryKey: ['paths'],
    queryFn: pathService.getLearningPaths,
  });
};

export const useLearningPath = (id: string) => {
  return useQuery({
    queryKey: ['path', id],
    queryFn: () => pathService.getPathById(id),
    enabled: !!id,
  });
};

export const useGeneratePath = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: pathService.generatePath,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['paths'] });
    },
  });
};

export const useUpdateNodeStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ pathId, nodeId, status }: { pathId: string, nodeId: string, status: string }) => 
      pathService.updateNodeStatus(pathId, nodeId, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['path', variables.pathId] });
    },
  });
};
