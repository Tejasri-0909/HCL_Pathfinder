import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';

export class PrerequisiteStrategy implements IRecommendationStrategy {
  name = 'Prerequisite';
  weight = 0.25;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    return candidates.map(candidate => {
      let score = 1.0;
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      const skillPrereqs = candidate.prerequisites || [];
      const coursePrereqs = candidate.prerequisiteCourses || [];

      // 1. Course Prerequisites
      for (const reqCourseId of coursePrereqs as any[]) {
        const idStr = reqCourseId?.toString();
        if (idStr && !context.completedCourseIds.has(idStr)) {
          score -= 0.3;
          factors.push({
            factor: 'Missing Course Prerequisite',
            detail: `You have not completed prerequisite course ${idStr} yet.`,
            weight: this.weight
          });
        }
      }

      // 2. Skill Prerequisites
      for (const prereq of skillPrereqs as any[]) {
        const skillId = prereq.skillId?.toString() || prereq.skillId;
        const requiredLevel = prereq.minimumLevel || prereq.minLevel || 1;
        const currentLevel = context.currentSkills.get(skillId) || 0;

        if (currentLevel < requiredLevel) {
          if (prereq.isCritical) {
            score -= 0.5;
            factors.push({
              factor: 'Missing Critical Skill Prerequisite',
              detail: `Requires skill ${skillId} at level ${requiredLevel} (current level: ${currentLevel}).`,
              weight: this.weight
            });
          } else {
            score -= 0.2;
            factors.push({
              factor: 'Missing Skill Prerequisite',
              detail: `Requires skill ${skillId} at level ${requiredLevel} (current level: ${currentLevel}).`,
              weight: this.weight
            });
          }
        }
      }

      score = Math.max(0.1, Math.min(1.0, score));

      if (score >= 0.95 && factors.length === 0) {
        factors.push({
          factor: 'Prerequisites Fully Met',
          detail: 'You meet all required prerequisite skills and courses for this module.',
          weight: this.weight
        });
      }

      return {
        itemId: candidate._id || candidate.id,
        itemType: candidate.type || 'course',
        score,
        factors
      };
    });
  }
}
