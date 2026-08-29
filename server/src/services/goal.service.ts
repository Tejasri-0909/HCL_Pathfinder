import Goal from '../models/Goal.model';
import LearnerProfile from '../models/LearnerProfile.model';
import { LearningPathService } from './learningPath.service';
import { RecommendationService } from './recommendation.service';

export class GoalService {
  private learningPathService = new LearningPathService();
  private recommendationService = new RecommendationService();

  async getGoals(userId: string) {
    return Goal.find({ userId }).sort({ createdAt: -1 });
  }

  async createGoal(userId: string, data: any) {
    if (data.status === 'active' || !data.status) {
      await Goal.updateMany({ userId, status: 'active' }, { status: 'paused' });
    }

    const created = await Goal.create({
      userId,
      ...data,
      status: data.status || 'active',
    });

    // Update targetRole in LearnerProfile if active goal specified
    if (created.targetRole) {
      await LearnerProfile.findOneAndUpdate(
        { userId },
        { $set: { targetRole: created.targetRole } },
        { upsert: true }
      );
    }

    // Event-driven adaptivity: Automatically regenerate learning path and recommendations for new active goal
    try {
      await this.learningPathService.generatePath(userId);
      await this.recommendationService.generateRecommendations(userId);
    } catch (err) {
      console.warn('Learning path & recommendation auto-generation note:', err);
    }

    return created;
  }

  async getGoalById(userId: string, goalId: string) {
    return Goal.findOne({ _id: goalId, userId });
  }

  async updateGoal(userId: string, goalId: string, data: any) {
    if (data.status === 'active') {
      await Goal.updateMany({ userId, _id: { $ne: goalId }, status: 'active' }, { status: 'paused' });
    }

    const updated = await Goal.findOneAndUpdate(
      { _id: goalId, userId },
      { $set: data },
      { new: true }
    );

    if (updated && updated.targetRole) {
      await LearnerProfile.findOneAndUpdate(
        { userId },
        { $set: { targetRole: updated.targetRole } },
        { upsert: true }
      );
    }

    if (data.status === 'active' || data.targetRole) {
      try {
        await this.learningPathService.generatePath(userId);
        await this.recommendationService.generateRecommendations(userId);
      } catch (err) {
        console.warn('Learning path adaptivity note:', err);
      }
    }

    return updated;
  }

  async deleteGoal(userId: string, goalId: string) {
    return Goal.findOneAndDelete({ _id: goalId, userId });
  }
}
