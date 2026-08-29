import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';

export class CareerPathStrategy implements IRecommendationStrategy {
  name = 'CareerPath';
  weight = 0.20;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    return candidates.map(candidate => {
      let score = 0;
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      const candidateCareerPaths = candidate.careerPaths || [];
      const tags = candidate.tags || [];

      if (context.careerPath && candidateCareerPaths.includes(context.careerPath)) {
        score += 0.8;
        factors.push({
          factor: 'Career Path Match',
          detail: `Aligned with your ${context.careerPath} career path.`,
          weight: this.weight
        });
      } else if (context.targetRole && tags.includes(context.targetRole)) {
        score += 0.5;
        factors.push({
          factor: 'Role Alignment',
          detail: `Relevant for becoming a ${context.targetRole}.`,
          weight: this.weight
        });
      }

      return {
        itemId: candidate._id || candidate.id,
        itemType: candidate.type || 'course',
        score: Math.min(1, score),
        factors
      };
    });
  }
}
