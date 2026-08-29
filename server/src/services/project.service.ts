import Project from '../models/Project.model';
import Progress from '../models/Progress.model';
import { LearningPathService } from './learningPath.service';

export class ProjectService {
  private learningPathService = new LearningPathService();

  async getProjects(filters: any, userId?: string): Promise<any[]> {
    const query: any = { $or: [{ isActive: true }, { isActive: { $exists: false } }] };
    if (filters.careerPath) query.careerPaths = filters.careerPath;
    if (filters.difficulty) query.difficultyLevel = filters.difficulty.toLowerCase();
    if (filters.search) query.title = new RegExp(filters.search, 'i');

    const projects = await Project.find(query).limit(50).lean();

    if (!userId) return projects;

    const progressList = await Progress.find({ userId, type: 'project' }).lean();
    const progressMap = new Map<string, any>();
    progressList.forEach((p) => {
      if (p.projectId) progressMap.set(p.projectId.toString(), p);
    });

    return projects.map((proj) => {
      const userProg = progressMap.get(proj._id.toString());
      return {
        ...proj,
        userProgress: userProg
          ? {
              id: userProg._id.toString(),
              status: userProg.status,
              completionPercentage: userProg.completionPercentage,
              startedAt: userProg.startedAt,
              completedAt: userProg.completedAt,
            }
          : null,
      };
    });
  }

  async getProjectDetail(projectId: string, userId?: string): Promise<any> {
    const project = await Project.findById(projectId)
      .populate('skillsRequired.skillId')
      .populate('skillsPracticed')
      .lean();

    if (!project) return null;

    let userProgress = null;
    if (userId) {
      const p = await Progress.findOne({ userId, projectId, type: 'project' }).lean();
      if (p) {
        userProgress = {
          id: p._id.toString(),
          status: p.status,
          completionPercentage: p.completionPercentage,
          timeSpentHours: p.timeSpentHours,
          startedAt: p.startedAt,
          completedAt: p.completedAt,
        };
      }
    }

    return {
      ...project,
      userProgress,
    };
  }

  async startProject(userId: string, projectId: string): Promise<any> {
    const project = await Project.findById(projectId);
    if (!project) throw new Error('Project not found');

    const existing = await Progress.findOne({ userId, projectId, type: 'project' });
    if (existing) {
      return {
        project,
        progress: existing,
        alreadyStarted: true,
      };
    }

    const progress = await Progress.create({
      userId,
      projectId,
      type: 'project',
      status: 'in-progress',
      completionPercentage: 0,
      startedAt: new Date(),
    });

    // Event-driven adaptivity trigger
    try {
      await this.learningPathService.adaptPathOnEvent(userId, 'project_started');
    } catch (err) {
      console.warn('Learning path adaptation note:', err);
    }

    return {
      project,
      progress,
      alreadyStarted: false,
    };
  }
}
