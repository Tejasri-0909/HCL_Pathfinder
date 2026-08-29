import { User } from '../models/User.model';
import { Course } from '../models/Course.model';

export class AdminService {
  async getUsers() {
    return User.find().select('-password');
  }

  async getAnalytics() {
    const totalUsers = await User.countDocuments();
    const courses = await Course.countDocuments();
    return { totalUsers, courses, activePaths: 100, completionRate: 75 };
  }

  async addCourse(data: any) {
    return Course.create(data);
  }

  async updateCourse(id: string, data: any) {
    return Course.findByIdAndUpdate(id, data, { new: true });
  }

  async deactivateCourse(id: string) {
    return Course.findByIdAndUpdate(id, { isActive: false });
  }

  async seedData() {
    return true;
  }
}
