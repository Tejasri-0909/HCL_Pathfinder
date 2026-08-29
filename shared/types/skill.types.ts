// ============================================
// Shared Type Definitions — Skills
// ============================================

export interface ISkill {
  _id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  parentSkillId?: string;
  relatedSkills: string[];
  difficultyToLearn: number; // 1-5
  isCore: boolean;
  createdAt: string;
}

export interface ISkillCategory {
  name: string;
  count: number;
}

export interface ISkillGap {
  skillId: string;
  skillName: string;
  currentLevel: number;
  targetLevel: number;
  gap: number;
  priorityScore: number;
  urgency: 'CRITICAL' | 'MODERATE' | 'LOW' | 'MET';
  recommendedCourses: string[];
}

export interface ISkillGapAnalysis {
  goalId: string;
  targetRole: string;
  gaps: ISkillGap[];
  overallReadiness: number; // 0-100
  totalGaps: number;
  criticalGaps: number;
}
