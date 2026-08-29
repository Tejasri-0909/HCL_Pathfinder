import { StructuredLearnerContext } from '../../services/userContext.service';

export interface AICompletionRequest {
  userQuestion: string;
  context: StructuredLearnerContext;
}

export interface AICompletionResponse {
  answer: string;
  providerName: string;
  contextUsed: {
    targetRole: string;
    skillsCount: number;
    nextRecommendedItem?: string;
    pathProgress: number;
  };
}

export interface IAIProvider {
  name: string;
  isAvailable(): boolean;
  generateCompletion(req: AICompletionRequest): Promise<AICompletionResponse>;
}
