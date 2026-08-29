import { IMLPlugin } from './IMLPlugin';
import { RecommendationContext, ScoredCandidate } from '../engine/strategies/IRecommendationStrategy';
import { logger } from '../../utils/logger';
import { env } from '../../config/env';

export class OpenAIPlugin implements IMLPlugin {
  name = 'OpenAI';
  private apiKey: string | undefined;

  async initialize(): Promise<void> {
    this.apiKey = env.OPENAI_API_KEY;
    if (!this.isAvailable()) {
      logger.warn('OpenAI API key not set. OpenAIPlugin will be disabled.');
    }
  }

  isAvailable(): boolean {
    return !!this.apiKey;
  }

  async getRecommendations(context: RecommendationContext, candidates: any[], limit: number): Promise<ScoredCandidate[]> {
    if (!this.isAvailable()) return [];
    logger.info('Calling OpenAI for recommendations...');
    // Real implementation would call OpenAI API here
    return [];
  }

  async getSimilarContent(contentId: string, limit: number): Promise<string[]> {
    if (!this.isAvailable()) return [];
    return [];
  }

  async generateExplanation(recommendation: any, context: RecommendationContext): Promise<string> {
    if (!this.isAvailable()) return 'AI explanation unavailable.';
    return `AI-generated explanation for why you should take this course.`;
  }

  async generateChatResponse(messages: Array<{role: string, content: string}>, context: any): Promise<string> {
    if (!this.isAvailable()) return 'Sorry, the AI chat is currently disabled.';
    return 'This is a simulated AI response.';
  }
}
