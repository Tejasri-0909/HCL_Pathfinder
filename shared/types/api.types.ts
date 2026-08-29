// ============================================
// Shared Type Definitions — API Responses
// ============================================

export interface IApiSuccessResponse<T = unknown> {
  success: true;
  data: T;
  message: string;
  meta?: IPaginationMeta;
}

export interface IApiErrorDetail {
  field?: string;
  message: string;
}

export interface IApiErrorResponse {
  success: false;
  error: {
    code: string;
    message: string;
    details?: IApiErrorDetail[];
  };
}

export type IApiResponse<T = unknown> = IApiSuccessResponse<T> | IApiErrorResponse;

export interface IPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IPaginationQuery {
  page?: number;
  limit?: number;
  sort?: string;
  order?: 'asc' | 'desc';
}

export interface IDashboardStats {
  totalCoursesCompleted: number;
  totalHoursLearned: number;
  currentStreak: number;
  overallProgress: number;
  activeGoals: number;
  skillsAcquired: number;
}

export interface IAIMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface IAIChatRequest {
  message: string;
  context?: 'general' | 'recommendation' | 'learning-path' | 'skill-gap';
}

export interface IAIChatResponse {
  reply: string;
  suggestions?: string[];
  relatedItems?: Array<{
    type: 'course' | 'skill' | 'project';
    id: string;
    title: string;
  }>;
}

export interface ICareerPath {
  id: string;
  name: string;
  description: string;
  targetRoles: string[];
  requiredSkills: Array<{
    skillId: string;
    skillName: string;
    targetLevel: number;
    importance: 'critical' | 'important' | 'nice-to-have';
  }>;
  estimatedMonths: number;
}
