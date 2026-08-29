// ============================================
// Shared Constants — Skill Levels
// ============================================

export const SKILL_LEVELS = {
  1: 'Beginner',
  2: 'Elementary',
  3: 'Intermediate',
  4: 'Advanced',
  5: 'Expert',
} as const;

export const SKILL_LEVEL_DESCRIPTIONS: Record<number, string> = {
  1: 'Basic awareness, can follow tutorials',
  2: 'Can work on simple tasks with guidance',
  3: 'Can work independently on standard tasks',
  4: 'Can handle complex problems and mentor others',
  5: 'Deep expertise, can architect solutions',
};

export const MIN_SKILL_LEVEL = 1;
export const MAX_SKILL_LEVEL = 5;
