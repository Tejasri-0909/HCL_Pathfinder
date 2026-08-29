export interface ScoredCandidate {
  itemId: string;
  itemType: 'course' | 'project';
  score: number;
  factors: Array<{ factor: string; detail: string; weight: number }>;
}

export interface RecommendationContext {
  userId: string;
  currentSkills: Map<string, number>; // skillId -> level
  targetSkills: Map<string, number>; // skillId -> target level
  completedCourseIds: Set<string>;
  careerPath: string;
  targetRole: string;
  availableHoursPerWeek: number;
  learningStyle: string;
  feedbackHistory: Array<{ targetId: string; sentiment: string; rating: number }>;
}

export interface IRecommendationStrategy {
  name: string;
  weight: number;
  score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]>;
}
