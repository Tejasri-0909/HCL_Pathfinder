import { User } from '../models/User.model';
import { Course } from '../models/Course.model';

export class AnalyticsService {
  async getOverview() {
    const totalUsers = await User.countDocuments();
    const totalCourses = await Course.countDocuments();
    return {
      totalUsers,
      totalCourses,
      activeUsersLast30Days: 150,
      averageCompletionRate: 68.5
    };
  }

  async getLearnerAnalytics(userId: string) {
    return {
      userId,
      coursesEnrolled: 5,
      coursesCompleted: 2,
      totalHours: 45
    };
  }

  async getPopularCourses() {
    return Course.find().limit(10);
  }

  async getTrendingSkills() {
    return [
      { skill: 'React', count: 120 },
      { skill: 'Node.js', count: 95 },
      { skill: 'Python', count: 85 }
    ];
  }
}
