// ============================================
// Shared Type Definitions — Courses & Projects
// ============================================

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface ICourseSkill {
  skillId: string;
  proficiencyGained: number; // 1-5
}

export interface ICoursePrerequisite {
  skillId: string;
  minimumLevel: number; // 1-5
}

export interface ICourseModule {
  title: string;
  description: string;
  estimatedHours: number;
  order: number;
}

export interface ICourse {
  _id: string;
  title: string;
  slug: string;
  description: string;
  provider: string;
  url?: string;
  thumbnail?: string;
  category: string;
  subcategory?: string;
  difficultyLevel: DifficultyLevel;
  estimatedHours: number;
  skillsTaught: ICourseSkill[];
  prerequisites: ICoursePrerequisite[];
  prerequisiteCourses: string[];
  tags: string[];
  rating: number;
  totalRatings: number;
  careerPaths: string[];
  modules: ICourseModule[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IProjectSkillRequirement {
  skillId: string;
  minimumLevel: number; // 1-5
}

export interface IProject {
  _id: string;
  title: string;
  slug: string;
  description: string;
  difficultyLevel: DifficultyLevel;
  estimatedHours: number;
  skillsRequired: IProjectSkillRequirement[];
  skillsPracticed: string[];
  careerPaths: string[];
  prerequisites: string[];
  deliverables: string[];
  rubric?: string;
  tags: string[];
  isActive: boolean;
  createdAt: string;
}
