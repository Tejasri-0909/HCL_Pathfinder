import Progress from '../models/Progress.model';
import LearningPath from '../models/LearningPath.model';
import Goal from '../models/Goal.model';
import LearnerProfile from '../models/LearnerProfile.model';
import { LearningPathService } from './learningPath.service';
import { RecommendationService } from './recommendation.service';

export class ProgressService {
  async getAllProgress(userId: string) {
    return Progress.find({ userId }).populate('courseId').populate('projectId').sort({ updatedAt: -1 });
  }

  async createProgress(userId: string, data: any) {
    const courseId = data.courseId || (data.targetType === 'course' ? data.targetId : undefined);
    const projectId = data.projectId || (data.targetType === 'project' ? data.targetId : undefined);
    const status = data.status || 'in-progress';

    const existing = await Progress.findOne({
      userId,
      ...(courseId ? { courseId } : { projectId }),
    });

    let result;
    if (existing) {
      existing.status = status;
      existing.completionPercentage = data.completionPercentage ?? existing.completionPercentage;
      existing.timeSpentHours = (existing.timeSpentHours || 0) + (data.timeSpentHours || data.addedHours || 0);
      if (status === 'completed' && !existing.completedAt) {
        existing.completedAt = new Date();
      }
      result = await existing.save();
    } else {
      result = await Progress.create({
        userId,
        courseId,
        projectId,
        status,
        completionPercentage: data.completionPercentage || 0,
        timeSpentHours: data.timeSpentHours || 0,
        startedAt: new Date(),
        completedAt: status === 'completed' ? new Date() : undefined,
      });
    }

    if (status === 'completed' && courseId) {
      await LearnerProfile.findOneAndUpdate(
        { userId },
        { $addToSet: { completedCourses: courseId } },
        { upsert: true }
      );

      try {
        const learningPathService = new LearningPathService();
        const recommendationService = new RecommendationService();
        await learningPathService.adaptPathOnEvent(userId, 'course_completed');
        await recommendationService.generateRecommendations(userId);
      } catch (err) {
        console.warn('Adaptation trigger note:', err);
      }
    }

    return result;
  }

  async updateProgress(userId: string, progressId: string, data: any) {
    const updated = await Progress.findOneAndUpdate(
      { _id: progressId, userId },
      { $set: data },
      { new: true }
    );

    if (data.status === 'completed' && updated?.courseId) {
      await LearnerProfile.findOneAndUpdate(
        { userId },
        { $addToSet: { completedCourses: updated.courseId } },
        { upsert: true }
      );

      try {
        const learningPathService = new LearningPathService();
        const recommendationService = new RecommendationService();
        await learningPathService.adaptPathOnEvent(userId, 'course_completed');
        await recommendationService.generateRecommendations(userId);
      } catch (err) {
        console.warn('Adaptation trigger note:', err);
      }
    }

    return updated;
  }

  async getDashboard(userId: string) {
    const progressList = await Progress.find({ userId });
    const activePath = await LearningPath.findOne({ userId, status: 'active' });
    const activeGoal = await Goal.findOne({ userId, status: 'active' });
    const profile = await LearnerProfile.findOne({ userId });

    const totalCompleted = progressList.filter((p: any) => p.status === 'completed').length;
    const hoursLearned = Math.round(progressList.reduce((acc, p: any) => acc + (p.timeSpentHours || 0), 0) * 10) / 10;
    const streak = await this.getStreak(userId);
    const overallProgress = activePath ? activePath.completionPercentage : 0;
    const targetRole = activeGoal ? activeGoal.targetRole : profile?.targetRole || null;

    const recentProgress = await Progress.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(5)
      .populate('courseId', 'title')
      .populate('projectId', 'title')
      .lean();

    const recentActivity = recentProgress.map((p: any) => ({
      id: p._id.toString(),
      type: p.status === 'completed' ? 'course_complete' : 'course_start',
      title: p.courseId?.title || p.projectId?.title || 'Learning Module',
      time: p.updatedAt ? new Date(p.updatedAt).toLocaleDateString() : 'Recently',
      description: p.status === 'completed' ? 'Completed module and updated skill progress.' : 'In progress',
    }));

    return {
      coursesCompleted: totalCompleted,
      hoursLearned,
      streak,
      overallProgress,
      targetRole,
      skillsCount: profile?.currentSkills?.length || 0,
      recentActivity,
    };
  }

  async getStreak(userId: string) {
    const records = await Progress.find({ userId }).select('updatedAt').sort({ updatedAt: -1 }).lean();
    if (records.length === 0) return 0;

    const dates = Array.from(new Set(records.map(r => new Date(r.updatedAt).toDateString())));
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let checkDate = new Date(today);

    for (let i = 0; i < dates.length; i++) {
      const dateStr = checkDate.toDateString();
      if (dates.includes(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (i === 0) {
        checkDate.setDate(checkDate.getDate() - 1);
        if (dates.includes(checkDate.toDateString())) {
          streak++;
          checkDate.setDate(checkDate.getDate() - 1);
        } else {
          break;
        }
      } else {
        break;
      }
    }

    return streak;
  }
}
