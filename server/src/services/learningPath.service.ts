import LearningPath from '../models/LearningPath.model';
import Goal from '../models/Goal.model';
import Course from '../models/Course.model';
import Project from '../models/Project.model';
import LearnerProfile from '../models/LearnerProfile.model';
import Progress from '../models/Progress.model';
import Skill from '../models/Skill.model';
import { PrerequisiteGraph } from '../ai/analysis/PrerequisiteGraph';
import { courseIntelligenceService } from './CourseIntelligenceService';

export class LearningPathService {
  private prereqGraph = new PrerequisiteGraph();

  async getLearningPaths(userId: string) {
    return LearningPath.find({ userId }).sort({ createdAt: -1 });
  }

  async getActivePath(userId: string) {
    return LearningPath.findOne({ userId, status: 'active' });
  }

  async generatePath(userId: string) {
    const goal = await Goal.findOne({ userId, status: 'active' });
    if (!goal) throw new Error('Active goal not found to generate learning path. Please set a target career goal.');

    const profile = await LearnerProfile.findOne({ userId });
    const currentSkills = profile?.currentSkills || [];
    const currentSkillsMap = new Map<string, number>();
    currentSkills.forEach((s: any) => {
      currentSkillsMap.set(s.skillId.toString(), s.proficiencyLevel);
    });

    const userProgress = await Progress.find({ userId });
    const completedCourseIds = new Set<string>();
    userProgress.forEach((p: any) => {
      if (p.status === 'completed' && p.courseId) {
        completedCourseIds.add(p.courseId.toString());
      }
    });

    // 1. Skill Gap Analysis
    const requiredSkillsList = goal.requiredSkills || [];
    const missingSkills: string[] = [];
    const requiredSkillIds: string[] = [];

    for (const reqSkill of requiredSkillsList as any[]) {
      const skillId = reqSkill.skillId?.toString() || reqSkill.toString();
      requiredSkillIds.push(skillId);
      const currentLevel = currentSkillsMap.get(skillId) || 0;
      if (currentLevel < (reqSkill.targetLevel || 3)) {
        missingSkills.push(skillId);
      }
    }

    // 2. Fetch candidate courses from DB matching target career & required skills
    const candidateCourses = await Course.find({
      $or: [
        { 'skillsTaught.skillId': { $in: requiredSkillIds } },
        { careerPaths: { $in: [goal.targetRole, goal.careerPath] } },
      ],
      isActive: { $ne: false },
    }).lean();

    const allCourses = await Course.find({ isActive: { $ne: false } }).lean();
    const allProjects = await Project.find({ isActive: { $ne: false } }).lean();

    // Deduplicate candidate courses
    const candidateMap = new Map<string, any>();
    candidateCourses.forEach((c: any) => candidateMap.set(c._id.toString(), c));

    // If few matching courses, add general catalog courses
    if (candidateMap.size < 3) {
      allCourses.slice(0, 5).forEach((c: any) => candidateMap.set(c._id.toString(), c));
    }

    const courseIdsToOrder = Array.from(candidateMap.keys());
    const sortedCourseIds = this.prereqGraph.topologicalSort(courseIdsToOrder, allCourses);

    const nodes: any[] = [];
    let totalHours = 0;

    // 3. Build Ordered Learning Path Nodes with Hard Prerequisite Constraint Checking
    for (let index = 0; index < sortedCourseIds.length; index++) {
      const courseId = sortedCourseIds[index];
      const course = candidateMap.get(courseId) || allCourses.find((c: any) => c._id.toString() === courseId);
      if (!course) continue;

      const isCompleted = completedCourseIds.has(courseId);
      const isUnlocked = this.prereqGraph.isCourseUnlocked(course, completedCourseIds, currentSkillsMap);

      let nodeStatus: 'completed' | 'available' | 'locked' = 'locked';
      if (isCompleted) {
        nodeStatus = 'completed';
      } else if (isUnlocked || index === 0) {
        nodeStatus = 'available';
      }

      const hours = course.estimatedHours || 10;
      totalHours += hours;

      let taughtSkillName = 'key competencies';
      if (course.skillsTaught && course.skillsTaught.length > 0) {
        const primarySkill = await Skill.findById(course.skillsTaught[0].skillId);
        if (primarySkill) taughtSkillName = primarySkill.name;
      }

      const nlpRelevance = courseIntelligenceService.getContentRelevance(course.title, [goal.targetRole, taughtSkillName]);
      const nlpPercent = Math.round(nlpRelevance * 100);

      const dynamicReason = isCompleted
        ? `Completed module for ${taughtSkillName}.`
        : `Recommended to build proficiency in ${taughtSkillName} for your target role as ${goal.targetRole} (Content NLP Match: ${nlpPercent}%).`;

      const phase = index < 2 ? 'foundation' : index < 5 ? 'intermediate' : 'advanced';

      nodes.push({
        type: 'course',
        referenceId: course._id,
        title: course.title,
        order: nodes.length + 1,
        phase,
        status: nodeStatus,
        reason: dynamicReason,
        dependencies: (course.prerequisiteCourses || []).map((pId: any) => pId.toString()),
        estimatedHours: hours,
      });

      // 4. Inject Assessment Checkpoint after core module cluster
      if (index === 1 || index === Math.floor(sortedCourseIds.length / 2)) {
        nodes.push({
          type: 'assessment',
          referenceId: course._id,
          title: `Assessment: ${course.title} Evaluation`,
          order: nodes.length + 1,
          phase: 'checkpoint',
          status: nodeStatus === 'completed' ? 'completed' : 'locked',
          reason: `Evaluate your mastery of ${taughtSkillName} before advancing.`,
          dependencies: [course._id.toString()],
          estimatedHours: 1,
        });
      }
    }

    // 5. Inject Hands-on Project Recommendation
    const matchingProject = allProjects.find((p: any) => p.careerPaths?.includes(goal.targetRole) || p.careerPaths?.includes(goal.careerPath)) || allProjects[0];
    if (matchingProject) {
      const projHours = matchingProject.estimatedHours || 15;
      totalHours += projHours;

      const allCourseNodesCompleted = nodes.filter(n => n.type === 'course').every(n => n.status === 'completed');

      nodes.push({
        type: 'project',
        referenceId: matchingProject._id,
        title: matchingProject.title,
        order: nodes.length + 1,
        phase: 'capstone',
        status: allCourseNodesCompleted ? 'available' : 'locked',
        reason: `Apply your acquired skills by building a real-world ${matchingProject.title} project for ${goal.targetRole}.`,
        dependencies: nodes.map(n => n.referenceId?.toString()).filter(Boolean),
        estimatedHours: projHours,
      });
    }

    const completedNodesCount = nodes.filter(n => n.status === 'completed').length;
    const completionPercentage = nodes.length > 0 ? Math.round((completedNodesCount / nodes.length) * 100) : 0;

    const pathData = {
      userId,
      goalId: goal._id,
      title: `Personalized Learning Path for ${goal.targetRole}`,
      status: 'active',
      nodes,
      estimatedTotalHours: totalHours,
      completionPercentage,
      lastGeneratedAt: new Date(),
      version: 1,
    };

    // Pause old paths
    await LearningPath.updateMany({ userId, status: 'active' }, { status: 'paused' });

    return LearningPath.create(pathData);
  }

  async getPathById(userId: string, pathId: string) {
    return LearningPath.findOne({ _id: pathId, userId });
  }

  async updatePath(userId: string, pathId: string, data: any) {
    return LearningPath.findOneAndUpdate({ _id: pathId, userId }, { $set: data }, { new: true });
  }

  async deletePath(userId: string, pathId: string) {
    return LearningPath.findOneAndDelete({ _id: pathId, userId });
  }

  async updateNodeStatus(userId: string, pathId: string, nodeId: string, status: string) {
    const path: any = await LearningPath.findOne({ _id: pathId, userId });
    if (!path) throw new Error('Path not found');

    const node = path.nodes.find((n: any) => n._id.toString() === nodeId || n.referenceId.toString() === nodeId);
    if (!node) throw new Error('Node not found');

    node.status = status;
    if (status === 'completed') {
      node.completedAt = new Date();
    } else if (status === 'in-progress' && !node.startedAt) {
      node.startedAt = new Date();
    }

    // Unlock dependent nodes if all dependencies completed
    path.nodes.forEach((n: any) => {
      if (n.status === 'locked') {
        const allDepsCompleted = (n.dependencies || []).every((depId: any) => {
          const depNode = path.nodes.find((dn: any) => dn.referenceId.toString() === depId.toString());
          return depNode ? depNode.status === 'completed' : true;
        });
        if (allDepsCompleted) {
          n.status = 'available';
        }
      }
    });

    const completedCount = path.nodes.filter((n: any) => n.status === 'completed').length;
    path.completionPercentage = Math.round((completedCount / path.nodes.length) * 100);

    if (path.completionPercentage === 100) {
      path.status = 'completed';
    }

    return path.save();
  }

  async adaptPathOnEvent(userId: string, eventType: string) {
    const activePath = await this.getActivePath(userId);
    if (!activePath) return null;
    return this.generatePath(userId);
  }

  async regeneratePath(userId: string, pathId?: string) {
    return this.generatePath(userId);
  }
}
