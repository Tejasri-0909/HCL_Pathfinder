import Goal from '../models/Goal.model';
import LearnerProfile from '../models/LearnerProfile.model';
import LearningPath from '../models/LearningPath.model';
import { RecommendationService } from './recommendation.service';
import { SkillService } from './skill.service';

export class NextActionService {
  private recommendationService = new RecommendationService();
  private skillService = new SkillService();

  async getNextAction(userId: string): Promise<any> {
    const [goal, profile, path, gapData, recs] = await Promise.all([
      Goal.findOne({ userId, status: 'active' }),
      LearnerProfile.findOne({ userId }),
      LearningPath.findOne({ userId, status: 'active' }),
      this.skillService.getGapAnalysis(userId).catch(() => ({ gaps: [] })),
      this.recommendationService.getRecommendations(userId).catch(() => []),
    ]);

    // Cold start check
    if (!goal && (!profile || (profile.currentSkills?.length === 0 && !profile.targetRole))) {
      return {
        type: 'onboarding',
        title: 'Set Up Your Career Goal & Skills',
        description: 'Complete your profile to generate your personalized learning path.',
        reason: 'No active career goal or technical skills configured yet.',
        itemId: 'onboarding',
        estimatedMinutes: 5,
        priority: 'CRITICAL',
      };
    }

    // Critical skill gap check
    const criticalGap = (gapData.gaps || []).find((g: any) => g.gap >= 2);

    // Active learning path next available node
    if (path && Array.isArray(path.nodes) && path.nodes.length > 0) {
      const nextNode = path.nodes.find((n: any) => n.status === 'in-progress' || n.status === 'available');
      if (nextNode) {
        return {
          type: nextNode.type || 'course',
          title: nextNode.title,
          description: nextNode.reason || `Step towards your goal as ${goal?.targetRole || 'Engineer'}.`,
          reason: `Next available module in your active learning roadmap. Prerequisite readiness verified.`,
          itemId: nextNode.referenceId?.toString() || (nextNode as any)._id?.toString() || 'module',
          estimatedMinutes: (nextNode.estimatedHours || 5) * 60,
          priority: criticalGap ? 'HIGH' : 'NORMAL',
          relatedSkill: criticalGap?.name || 'Core Domain Skill',
        };
      }
    }

    // Top recommendation fallback
    if (recs.length > 0) {
      const topRec = recs[0];
      return {
        type: topRec.type || 'course',
        title: topRec.title,
        description: topRec.reason || `Top recommended candidate for ${goal?.targetRole || 'your active path'}.`,
        reason: topRec.reason || 'Highest match score based on multi-signal recommendation engine.',
        itemId: topRec.courseId?.toString() || topRec.referenceId?.toString(),
        estimatedMinutes: (topRec.estimatedHours || 10) * 60,
        priority: 'HIGH',
        relatedSkill: criticalGap?.name || topRec.category,
      };
    }

    return {
      type: 'course',
      title: 'Explore Course Catalog',
      description: 'Discover new technical modules aligned with your career interests.',
      reason: 'Select a course to start your technical learning journey.',
      itemId: 'catalog',
      estimatedMinutes: 30,
      priority: 'NORMAL',
    };
  }
}
