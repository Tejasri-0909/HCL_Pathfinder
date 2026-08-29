import { Course } from '../models/Course.model';

export class CourseService {
  async getCourses(filters: any, page: number, limit: number) {
    const query: any = {};
    if (filters.category) query.category = filters.category;
    if (filters.difficulty) query.difficulty = filters.difficulty;
    if (filters.careerPath) query.careerPaths = filters.careerPath;

    const courses = await Course.find(query)
      .skip((page - 1) * limit)
      .limit(limit);
    const total = await Course.countDocuments(query);
    return { courses, total, page, limit };
  }

  async searchCourses(query: string) {
    if (!query) return [];
    return Course.find({ $text: { $search: query } }).limit(20);
  }

  async getCourseDetail(courseId: string) {
    return Course.findById(courseId).populate('skillsTaught.skillId');
  }

  async getPrerequisites(courseId: string) {
    const course = await Course.findById(courseId).populate('prerequisites');
    if (!course) throw new Error('Course not found');
    return course.prerequisites;
  }
}
