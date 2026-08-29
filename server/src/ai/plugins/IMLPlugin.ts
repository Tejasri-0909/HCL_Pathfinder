import { RecommendationContext, ScoredCandidate } from '../engine/strategies/IRecommendationStrategy';

export interface IMLPlugin {
  name: string;
  initialize(): Promise<void>;
  isAvailable(): boolean;
  getRecommendations(context: RecommendationContext, candidates: any[], limit: number): Promise<ScoredCandidate[]>;
  getSimilarContent(contentId: string, limit: number): Promise<string[]>;
  generateExplanation(recommendation: any, context: RecommendationContext): Promise<string>;
  generateChatResponse(messages: Array<{role: string, content: string}>, context: any): Promise<string>;
}
