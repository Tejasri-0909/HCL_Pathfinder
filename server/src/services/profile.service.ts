import LearnerProfile from '../models/LearnerProfile.model';
import Skill from '../models/Skill.model';
import { LearningPathService } from './learningPath.service';
import { RecommendationService } from './recommendation.service';

export class ProfileService {
  private learningPathService = new LearningPathService();
  private recommendationService = new RecommendationService();

  async getProfile(userId: string) {
    let profile = await LearnerProfile.findOne({ userId }).populate('currentSkills.skillId');
    if (!profile) {
      profile = await LearnerProfile.create({
        userId,
        currentRole: 'Learner',
        currentSkills: [],
        interests: [],
        completedCourses: [],
        inProgressCourses: [],
      });
      profile = await profile.populate('currentSkills.skillId');
    }
    return profile;
  }

  async updateProfile(userId: string, data: any) {
    const updated = await LearnerProfile.findOneAndUpdate(
      { userId },
      { $set: data },
      { new: true, upsert: true }
    ).populate('currentSkills.skillId');

    // Trigger adaptation if targetRole or currentRole changes
    if (data.targetRole || data.currentRole) {
      try {
        await this.learningPathService.adaptPathOnEvent(userId, 'profile_updated');
        await this.recommendationService.generateRecommendations(userId);
      } catch (err) {
        console.warn('Adaptation trigger note:', err);
      }
    }

    return updated;
  }

  async updateSkills(userId: string, rawSkills: any[]) {
    const resolvedSkills: any[] = [];

    for (const item of rawSkills) {
      let skillId = item.skillId;
      const name = item.name || item.skillName;
      const proficiencyLevel = Math.min(5, Math.max(1, Number(item.proficiencyLevel || item.level || 1)));

      if (!skillId && name) {
        let skillDoc = await Skill.findOne({ name: new RegExp(`^${name}$`, 'i') });
        if (!skillDoc) {
          skillDoc = await Skill.create({
            name,
            slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            category: item.category || 'General',
            difficultyToLearn: 3,
            isCore: true,
          });
        }
        skillId = skillDoc._id;
      }

      if (skillId) {
        resolvedSkills.push({
          skillId,
          proficiencyLevel,
          lastAssessedAt: new Date(),
        });
      }
    }

    const updated = await LearnerProfile.findOneAndUpdate(
      { userId },
      { $set: { currentSkills: resolvedSkills } },
      { new: true, upsert: true }
    ).populate('currentSkills.skillId');

    // Trigger event-driven adaptation for learning path & recommendations
    try {
      await this.learningPathService.adaptPathOnEvent(userId, 'skill_updated');
      await this.recommendationService.generateRecommendations(userId);
    } catch (err) {
      console.warn('Skill update adaptation note:', err);
    }

    return updated;
  }

  async getSummary(userId: string) {
    const profile = await this.getProfile(userId);
    return {
      interests: profile.interests || [],
      learningStyle: profile.preferredLearningStyle || 'mixed',
      currentRole: profile.currentRole || 'Learner',
      targetRole: profile.targetRole || 'Not specified',
      skillsCount: profile.currentSkills?.length || 0,
    };
  }
}
