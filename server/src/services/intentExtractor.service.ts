import LearnerProfile from '../models/LearnerProfile.model';
import Goal from '../models/Goal.model';
import { RecommendationService } from './recommendation.service';
import { LearningPathService } from './learningPath.service';

export interface ExtractedIntent {
  intent: 'SET_GOAL' | 'UPDATE_SKILL' | 'SET_TIME' | 'GENERAL_QUERY';
  confidence: number;
  extractedData: any;
  actionTakenMessage?: string;
}

export class IntentExtractorService {
  private recommendationService = new RecommendationService();
  private learningPathService = new LearningPathService();

  async processNaturalLanguageInput(userId: string, input: string): Promise<ExtractedIntent> {
    const text = input.toLowerCase();

    // 1. Goal Detection
    const roles = [
      'data scientist',
      'frontend developer',
      'backend developer',
      'full stack developer',
      'machine learning engineer',
      'devops engineer',
      'cybersecurity analyst',
      'cloud engineer',
      'data analyst',
      'data engineer',
    ];

    for (const role of roles) {
      if ((text.includes('become a') || text.includes('want to be') || text.includes('goal is') || text.includes('target role')) && text.includes(role)) {
        const titleRole = role.split(' ').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
        
        await Goal.updateMany({ userId, status: 'active' }, { status: 'paused' });
        await Goal.create({
          userId,
          title: `Master ${titleRole}`,
          careerPath: titleRole,
          targetRole: titleRole,
          priority: 'high',
          status: 'active',
          requiredSkills: [],
        });

        await LearnerProfile.findOneAndUpdate(
          { userId },
          { $set: { targetRole: titleRole } },
          { upsert: true }
        );

        try {
          await this.learningPathService.generatePath(userId);
          await this.recommendationService.generateRecommendations(userId);
        } catch (err) {
          console.warn('Adaptation trigger note:', err);
        }

        return {
          intent: 'SET_GOAL',
          confidence: 0.95,
          extractedData: { targetRole: titleRole },
          actionTakenMessage: `Updated your target career goal to **${titleRole}** in MongoDB Atlas and regenerated your personalized learning path!`,
        };
      }
    }

    // 2. Skill Proficiency Detection
    if (text.includes('know') || text.includes('weak in') || text.includes('good at') || text.includes('proficient')) {
      const skillsToUpdate: any[] = [];

      if (text.includes('python')) {
        const level = text.includes('weak in python') ? 2 : text.includes('know python') || text.includes('good at python') ? 4 : 3;
        skillsToUpdate.push({ name: 'Python', proficiencyLevel: level });
      }
      if (text.includes('sql')) {
        const level = text.includes('weak in sql') || text.includes('weak at sql') ? 1 : 3;
        skillsToUpdate.push({ name: 'SQL', proficiencyLevel: level });
      }
      if (text.includes('machine learning') || text.includes('ml')) {
        const level = text.includes('weak in ml') || text.includes('weak at machine learning') ? 1 : 3;
        skillsToUpdate.push({ name: 'Machine Learning', proficiencyLevel: level });
      }

      if (skillsToUpdate.length > 0) {
        try {
          const profileServiceModule = await import('./profile.service');
          const ps = new profileServiceModule.ProfileService();
          await ps.updateSkills(userId, skillsToUpdate);
        } catch (err) {
          console.warn('Skill update error:', err);
        }

        const skillNamesStr = skillsToUpdate.map((s) => `${s.name} (${s.proficiencyLevel}/5)`).join(', ');
        return {
          intent: 'UPDATE_SKILL',
          confidence: 0.85,
          extractedData: { skills: skillsToUpdate },
          actionTakenMessage: `Updated your technical skills in MongoDB Atlas: **${skillNamesStr}**.`,
        };
      }
    }

    return {
      intent: 'GENERAL_QUERY',
      confidence: 0.5,
      extractedData: null,
    };
  }
}
