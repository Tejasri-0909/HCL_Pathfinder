// ============================================
// Shared Type Definitions — Learning Paths & Goals
// ============================================

export type GoalStatus = 'active' | 'paused' | 'completed' | 'abandoned';
export type GoalPriority = 'high' | 'medium' | 'low';

export interface IGoalRequiredSkill {
  skillId: string;
  targetLevel: number; // 1-5
}

export interface IGoal {
  _id: string;
  userId: string;
  title: string;
  careerPath: string;
  targetRole: string;
  requiredSkills: IGoalRequiredSkill[];
  targetDate?: string;
  priority: GoalPriority;
  status: GoalStatus;
  createdAt: string;
  updatedAt: string;
}

export type PathNodeType = 'course' | 'project' | 'assessment' | 'milestone';
export type PathNodePhase = 'foundation' | 'intermediate' | 'advanced' | 'capstone';
export type PathNodeStatus = 'locked' | 'available' | 'in-progress' | 'completed' | 'skipped';
export type LearningPathStatus = 'active' | 'completed' | 'paused';

export interface IPathNode {
  _id: string;
  type: PathNodeType;
  referenceId: string;
  title: string;
  order: number;
  phase: PathNodePhase;
  status: PathNodeStatus;
  reason: string;
  dependencies: string[];
  estimatedHours: number;
  startedAt?: string;
  completedAt?: string;
}

export interface ILearningPath {
  _id: string;
  userId: string;
  goalId: string;
  title: string;
  status: LearningPathStatus;
  nodes: IPathNode[];
  estimatedTotalHours: number;
  completionPercentage: number;
  lastGeneratedAt: string;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export type ProgressStatus = 'not-started' | 'in-progress' | 'completed' | 'dropped';

export interface IModuleProgress {
  moduleIndex: number;
  status: ProgressStatus;
  completedAt?: string;
}

export interface IProgress {
  _id: string;
  userId: string;
  courseId?: string;
  projectId?: string;
  learningPathId: string;
  type: 'course' | 'project';
  status: ProgressStatus;
  completionPercentage: number;
  moduleProgress?: IModuleProgress[];
  timeSpentHours: number;
  startedAt?: string;
  completedAt?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AssessmentType = 'skill-check' | 'milestone' | 'quiz' | 'self-assessment';

export interface IAssessmentQuestion {
  question: string;
  options?: string[];
  correctAnswer?: string;
  userAnswer?: string;
  isCorrect?: boolean;
}

export interface IAssessment {
  _id: string;
  userId: string;
  type: AssessmentType;
  title: string;
  skillId?: string;
  courseId?: string;
  learningPathId?: string;
  questions?: IAssessmentQuestion[];
  score?: number;
  passed: boolean;
  skillLevelBefore?: number;
  skillLevelAfter?: number;
  feedback?: string;
  completedAt: string;
  createdAt: string;
}

export type FeedbackTargetType = 'course' | 'project' | 'recommendation' | 'learning-path' | 'platform';
export type FeedbackSentiment = 'positive' | 'neutral' | 'negative';

export interface IFeedback {
  _id: string;
  userId: string;
  targetType: FeedbackTargetType;
  targetId?: string;
  rating: number; // 1-5
  sentiment: FeedbackSentiment;
  comment?: string;
  tags?: string[];
  isProcessed: boolean;
  createdAt: string;
}

export interface IRecommendationScoreBreakdown {
  skillGapScore: number;
  contentSimilarityScore: number;
  prerequisiteReadiness: number;
  careerRelevance: number;
  difficultyMatch: number;
  feedbackAdjustment: number;
}

export interface IRecommendationFactor {
  factor: string;
  detail: string;
  weight: number;
}

export type RecommendationType = 'course' | 'project' | 'skill' | 'resource';
export type RecommendationStatus = 'active' | 'accepted' | 'dismissed' | 'expired';

export interface IRecommendation {
  _id: string;
  userId: string;
  type: RecommendationType;
  referenceId: string;
  score: number;
  scoreBreakdown: IRecommendationScoreBreakdown;
  reason: string;
  reasonFactors: IRecommendationFactor[];
  status: RecommendationStatus;
  generatedAt: string;
  expiresAt?: string;
}
