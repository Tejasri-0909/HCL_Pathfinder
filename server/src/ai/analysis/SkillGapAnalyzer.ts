export interface SkillRequirement {
  skillId: string;
  targetLevel: number;
  importance?: number;
}

export interface SkillGapResult {
  skillId: string;
  currentLevel: number;
  targetLevel: number;
  gap: number;
  importance: number;
  priorityScore: number;
  urgency: 'CRITICAL' | 'MODERATE' | 'LOW' | 'MET';
}

export class SkillGapAnalyzer {
  analyze(
    currentSkills: Map<string, number>,
    requiredSkills: SkillRequirement[]
  ): { gaps: SkillGapResult[], readinessPercentage: number } {
    const gaps: SkillGapResult[] = [];
    let totalImportance = 0;
    let acquiredImportance = 0;

    for (const req of requiredSkills) {
      const currentLevel = currentSkills.get(req.skillId) || 0;
      const targetLevel = req.targetLevel;
      const importance = req.importance || 1;
      
      totalImportance += (targetLevel * importance);
      acquiredImportance += (Math.min(currentLevel, targetLevel) * importance);

      const gapSize = targetLevel - currentLevel;

      if (gapSize > 0) {
        let urgency: 'CRITICAL' | 'MODERATE' | 'LOW' = 'LOW';
        if (gapSize >= 2 || importance >= 3) {
          urgency = 'CRITICAL';
        } else if (gapSize === 1 && importance === 2) {
          urgency = 'MODERATE';
        }

        gaps.push({
          skillId: req.skillId,
          currentLevel,
          targetLevel,
          gap: gapSize,
          importance,
          priorityScore: gapSize * importance,
          urgency
        });
      } else {
        gaps.push({
          skillId: req.skillId,
          currentLevel,
          targetLevel,
          gap: 0,
          importance,
          priorityScore: 0,
          urgency: 'MET'
        });
      }
    }

    gaps.sort((a, b) => b.priorityScore - a.priorityScore);

    const readinessPercentage = totalImportance > 0 
      ? Math.round((acquiredImportance / totalImportance) * 100) 
      : 100;

    return { gaps, readinessPercentage };
  }
}
