import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';
import { courseIntelligenceService } from '../../../services/CourseIntelligenceService';

export class ContentSimilarityStrategy implements IRecommendationStrategy {
  name = 'CourseContentIntelligenceNLP';
  weight = 0.15;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    const queryTerms: string[] = [];

    if (context.targetRole) queryTerms.push(context.targetRole);
    if (context.careerPath) queryTerms.push(context.careerPath);

    // Add target skill gaps to NLP query terms
    if (context.targetSkills) {
      context.targetSkills.forEach((targetLvl, skillId) => {
        const currentLvl = context.currentSkills.get(skillId) || 0;
        if (targetLvl > currentLvl) {
          queryTerms.push(skillId);
        }
      });
    }

    return candidates.map(candidate => {
      const courseTitle = candidate.title || '';
      const nlpRelevance = courseIntelligenceService.getContentRelevance(courseTitle, queryTerms);
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      if (nlpRelevance > 0.5) {
        factors.push({
          factor: 'Course NLP Intelligence Signal',
          detail: `High topic relevance match (${Math.round(nlpRelevance * 100)}%) for target role "${context.targetRole || 'Career Goal'}" derived from Course Review Content NLP embeddings.`,
          weight: this.weight
        });
      }

      return {
        itemId: candidate._id || candidate.id,
        itemType: candidate.type || 'course',
        score: nlpRelevance,
        factors
      };
    });
  }
}
