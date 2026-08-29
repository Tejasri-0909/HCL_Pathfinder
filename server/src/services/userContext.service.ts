import LearnerProfile from '../models/LearnerProfile.model';
import Goal from '../models/Goal.model';
import LearningPath from '../models/LearningPath.model';
import { SkillService } from './skill.service';
import { RecommendationService } from './recommendation.service';
import { ProgressService } from './progress.service';
import { NextActionService } from './nextAction.service';

export interface StructuredLearnerContext {
  userId: string;
  currentRole: string;
  targetRole: string;
  activeGoalTitle: string;
  hoursPerWeek: number;
  learningStyle: string;
  currentSkills: { name: string; level: number }[];
  skillGaps: { name: string; currentLevel: number; targetLevel: number; gap: number }[];
  completedCoursesCount: number;
  completedCourseTitles: string[];
  hoursLearned: number;
  streak: number;
  nextAction: {
    type: string;
    title: string;
    description: string;
    reason: string;
    itemId: string;
    estimatedMinutes: number;
    priority: string;
    relatedSkill?: string;
  } | null;
  activeLearningPath: {
    title: string;
    completionPercentage: number;
    currentNodeTitle?: string;
    nextAvailableNodeTitle?: string;
    totalNodes: number;
    lockedNodesCount: number;
  } | null;
  topRecommendations: {
    title: string;
    category: string;
    difficulty: string;
    matchScore: number;
    reason: string;
  }[];
}

export class UserContextService {
  private skillService = new SkillService();
  private recommendationService = new RecommendationService();
  private progressService = new ProgressService();
  private nextActionService = new NextActionService();

  async getLearnerContext(userId: string): Promise<StructuredLearnerContext> {
    const [profile, activeGoal, path, rawGap, rawRecs, dash, nextAction] = await Promise.all([
      LearnerProfile.findOne({ userId }).populate('currentSkills.skillId').populate('completedCourses'),
      Goal.findOne({ userId, status: 'active' }),
      LearningPath.findOne({ userId, status: 'active' }),
      this.skillService.getGapAnalysis(userId).catch(() => ({ gaps: [] })),
      this.recommendationService.getRecommendations(userId).catch(() => []),
      this.progressService.getDashboard(userId).catch(() => ({ coursesCompleted: 0, hoursLearned: 0, streak: 0 })),
      this.nextActionService.getNextAction(userId).catch(() => null),
    ]);

    const currentSkills = (profile?.currentSkills || []).map((s: any) => ({
      name: s.skillId?.name || s.name || 'Skill',
      level: s.proficiencyLevel || 1,
    }));

    const skillGaps = (rawGap.gaps || []).map((g: any) => ({
      name: g.name,
      currentLevel: g.currentLevel,
      targetLevel: g.targetLevel,
      gap: g.gap,
    }));

    const completedCourseTitles = (profile?.completedCourses || []).map((c: any) => c.title || 'Completed Course');

    let activeLearningPath: StructuredLearnerContext['activeLearningPath'] = null;
    if (path && Array.isArray(path.nodes) && path.nodes.length > 0) {
      const currentNode = path.nodes.find((n: any) => n.status === 'in-progress' || n.status === 'available');
      const nextAvailable = path.nodes.find((n: any) => n.status === 'available');
      const lockedCount = path.nodes.filter((n: any) => n.status === 'locked').length;

      activeLearningPath = {
        title: path.title,
        completionPercentage: path.completionPercentage || 0,
        currentNodeTitle: currentNode?.title || 'None in progress',
        nextAvailableNodeTitle: nextAvailable?.title || currentNode?.title || 'Path Completed',
        totalNodes: path.nodes.length,
        lockedNodesCount: lockedCount,
      };
    }

    const topRecommendations = (rawRecs || []).slice(0, 5).map((r: any) => ({
      title: r.title || 'Recommended Module',
      category: r.category || 'General',
      difficulty: r.difficulty || 'Intermediate',
      matchScore: Math.round((r.score || 0.8) * 100),
      reason: r.reason || 'Recommended based on your career goal.',
    }));

    return {
      userId,
      currentRole: profile?.currentRole || 'Learner',
      targetRole: activeGoal?.targetRole || profile?.targetRole || 'Not specified',
      activeGoalTitle: activeGoal?.title || 'No active goal set',
      hoursPerWeek: profile?.availableHoursPerWeek || 10,
      learningStyle: profile?.preferredLearningStyle || 'mixed',
      currentSkills,
      skillGaps,
      completedCoursesCount: dash.coursesCompleted || completedCourseTitles.length,
      completedCourseTitles,
      hoursLearned: dash.hoursLearned || 0,
      streak: dash.streak || 0,
      nextAction,
      activeLearningPath,
      topRecommendations,
    };
  }
}
