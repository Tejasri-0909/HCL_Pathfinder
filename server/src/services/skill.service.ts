import Skill from '../models/Skill.model';
import LearnerProfile from '../models/LearnerProfile.model';
import Goal from '../models/Goal.model';
import Course from '../models/Course.model';

export class SkillService {
  async getSkills(query: any) {
    const filter: any = {};
    if (query.category) filter.category = query.category;
    if (query.search) filter.name = new RegExp(query.search, 'i');
    return Skill.find(filter).limit(50);
  }

  async getCategories() {
    return Skill.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);
  }

  async assessSkills(userId: string, assessments: any[]) {
    const profile = await LearnerProfile.findOne({ userId });
    if (!profile) throw new Error('Profile not found');

    const updatedSkills = profile.currentSkills || [];
    assessments.forEach(assessment => {
      const existingIdx = updatedSkills.findIndex(s => s.skillId.toString() === assessment.skillId);
      if (existingIdx > -1) {
        updatedSkills[existingIdx].proficiencyLevel = assessment.level;
      } else {
        updatedSkills.push(assessment);
      }
    });

    profile.currentSkills = updatedSkills;
    return profile.save();
  }

  async getGapAnalysis(userId: string) {
    const goal = await Goal.findOne({ userId, status: 'active' });
    const profile = await LearnerProfile.findOne({ userId });
    const currentSkills = profile?.currentSkills || [];

    if (!goal) {
      return { activeGoalId: null, gaps: [] };
    }

    const gaps: any[] = [];
    for (const reqSkill of (goal.requiredSkills || []) as any[]) {
      const skillDoc = await Skill.findById(reqSkill.skillId);
      const current = currentSkills.find(s => s.skillId.toString() === reqSkill.skillId.toString());
      const currentLevel = current ? current.proficiencyLevel : 0;
      const gap = reqSkill.targetLevel - currentLevel;
      
      let urgency = 'MET';
      if (gap >= 3) urgency = 'CRITICAL';
      else if (gap >= 2) urgency = 'MODERATE';
      else if (gap >= 1) urgency = 'LOW';

      const courses = await Course.find({ 'skillsTaught.skillId': reqSkill.skillId }).limit(3);

      gaps.push({
        skillId: reqSkill.skillId,
        name: skillDoc?.name || 'Skill',
        targetLevel: reqSkill.targetLevel,
        currentLevel,
        gap: Math.max(0, gap),
        urgency,
        recommendedCourses: courses
      });
    }

    gaps.sort((a, b) => b.gap - a.gap);
    return { activeGoalId: goal._id, gaps };
  }

  async getSkillById(skillId: string) {
    return Skill.findById(skillId).populate('relatedSkills');
  }
}
