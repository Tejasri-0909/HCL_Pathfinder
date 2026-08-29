import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';

export class SkillGapStrategy implements IRecommendationStrategy {
  name = 'SkillGap';
  weight = 0.35;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    return candidates.map(candidate => {
      let score = 0;
      let maxScore = 0;
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      const skillsTaught = candidate.skillsTaught || [];
      if (skillsTaught.length === 0) {
        return {
          itemId: candidate._id || candidate.id,
          itemType: candidate.type || 'course',
          score: 0.1,
          factors: []
        };
      }

      for (const skill of skillsTaught as any[]) {
        const skillId = skill.skillId?.toString() || skill.skillId;
        const targetLevel = context.targetSkills.get(skillId) || 0;
        const currentLevel = context.currentSkills.get(skillId) || 0;
        const proficiencyGained = skill.proficiencyGained || skill.level || 3;

        if (targetLevel > 0 && currentLevel < targetLevel) {
          const gapSize = Math.max(1, targetLevel - currentLevel);
          const gainedLevel = Math.min(proficiencyGained, targetLevel);
          const effectiveGain = Math.max(0, gainedLevel - currentLevel);

          if (effectiveGain > 0) {
            const skillImportance = skill.importance || 1;
            const skillScore = (effectiveGain / gapSize) * skillImportance;
            score += skillScore;
            maxScore += skillImportance;

            factors.push({
              factor: 'Skill Gap Addressed',
              detail: `Teaches skill gap to level ${gainedLevel} (required level ${targetLevel}).`,
              weight: this.weight
            });
          }
        }
      }

      // If no explicit target skill match in user goal, check category skill relevance
      const finalScore = maxScore > 0 ? Math.min(1.0, score / maxScore) : 0.15;

      return {
        itemId: candidate._id || candidate.id,
        itemType: candidate.type || 'course',
        score: finalScore,
        factors: finalScore > 0.15 ? factors : []
      };
    });
  }
}
