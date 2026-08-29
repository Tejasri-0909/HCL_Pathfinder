import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';

export class LearningPatternStrategy implements IRecommendationStrategy {
  name = 'LearningPattern';
  weight = 0.10;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    const pattern = (context as any).learningPattern || {};
    const preferredDiff = pattern.preferredDifficulty || 'Intermediate';
    const projectPref = pattern.projectPreference ?? 0.5;

    return candidates.map((item) => {
      let score = 0.5; // Baseline
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      const itemDiff = item.difficultyLevel || item.difficulty || 'Intermediate';
      const isProject = !item.skillsTaught;

      if (itemDiff.toLowerCase() === preferredDiff.toLowerCase()) {
        score += 0.3;
        factors.push({
          factor: 'Difficulty Match',
          detail: `Matches your preferred learning difficulty (${preferredDiff}).`,
          weight: this.weight,
        });
      }

      if (isProject && projectPref > 0.6) {
        score += 0.2;
        factors.push({
          factor: 'Hands-on Preference',
          detail: 'Prioritized based on your high project completion rate.',
          weight: this.weight,
        });
      }

      return {
        itemId: item._id.toString(),
        itemType: isProject ? 'project' : 'course',
        score: Math.min(1.0, Math.max(0.0, score)),
        factors,
      };
    });
  }
}
