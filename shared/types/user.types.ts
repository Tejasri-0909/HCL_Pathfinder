// ============================================
// Shared Type Definitions — User & Auth
// ============================================

export type UserRole = 'learner' | 'admin';

export interface IUser {
  _id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  isOnboarded: boolean;
  avatar?: string;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ILoginRequest {
  email: string;
  password: string;
}

export interface IRegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
}

export interface IAuthResponse {
  user: IUser;
  accessToken: string;
}

export interface IChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export type LearningStyle = 'visual' | 'reading' | 'hands-on' | 'video' | 'mixed';

export interface IUserSkill {
  skillId: string;
  proficiencyLevel: number; // 1-5
  yearsOfExperience?: number;
  lastAssessedAt?: string;
}

export interface ILearnerProfile {
  _id: string;
  userId: string;
  currentSkills: IUserSkill[];
  interests: string[];
  preferredLearningStyle: LearningStyle;
  availableHoursPerWeek: number;
  educationLevel?: string;
  currentRole?: string;
  targetRole?: string;
  bio?: string;
  completedCourses: string[];
  createdAt: string;
  updatedAt: string;
}
