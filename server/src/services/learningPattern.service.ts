import LearningPattern from '../models/LearningPattern.model';
import Progress from '../models/Progress.model';
import Feedback from '../models/Feedback.model';
import Assessment from '../models/Assessment.model';

export class LearningPatternService {
  async getLearningPattern(userId: string): Promise<any> {
    let pattern = await LearningPattern.findOne({ userId });
    if (!pattern) {
      pattern = await this.updateLearningPattern(userId);
    }
    return pattern;
  }

  async updateLearningPattern(userId: string): Promise<any> {
    const [progressList, feedbackList, assessmentList] = await Promise.all([
      Progress.find({ userId }).lean(),
      Feedback.find({ userId }).lean(),
      Assessment.find({ userId }).lean(),
    ]);

    const totalProgress = progressList.length;
    const completedProgress = progressList.filter((p: any) => p.status === 'completed');
    const droppedProgress = progressList.filter((p: any) => p.status === 'dropped');
    const projectProgress = progressList.filter((p: any) => p.type === 'project');

    const completionRate = totalProgress > 0 ? Math.round((completedProgress.length / totalProgress) * 100) : 80;
    const abandonmentRate = totalProgress > 0 ? Math.round((droppedProgress.length / totalProgress) * 100) : 10;
    const projectPreference = totalProgress > 0 ? Math.min(1.0, projectProgress.length / totalProgress) : 0.5;

    const passedAssessments = assessmentList.filter((a: any) => a.passed);
    const assessmentStrength = assessmentList.length > 0 ? Math.round((passedAssessments.length / assessmentList.length) * 100) : 80;

    let preferredDifficulty: 'Beginner' | 'Intermediate' | 'Advanced' = 'Intermediate';
    const tooEasyFb = feedbackList.filter((f: any) => f.comment === 'too_easy' || f.comment?.includes('easy'));
    const tooHardFb = feedbackList.filter((f: any) => f.comment === 'too_difficult' || f.comment?.includes('difficult'));

    if (tooEasyFb.length > tooHardFb.length) preferredDifficulty = 'Advanced';
    else if (tooHardFb.length > tooEasyFb.length) preferredDifficulty = 'Beginner';

    let pace: 'slow' | 'moderate' | 'fast' = 'moderate';
    if (completedProgress.length >= 3 && completionRate > 85) pace = 'fast';
    else if (abandonmentRate > 30) pace = 'slow';

    const pattern = await LearningPattern.findOneAndUpdate(
      { userId },
      {
        $set: {
          pace,
          preferredDifficulty,
          completionRate,
          abandonmentRate,
          assessmentStrength,
          projectPreference,
          lastActiveAt: new Date(),
        },
      },
      { upsert: true, new: true }
    );

    return pattern;
  }
}
