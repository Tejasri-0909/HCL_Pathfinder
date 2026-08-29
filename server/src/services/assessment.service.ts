import { LearnerProfile } from '../models/LearnerProfile.model';
import { LearningPathService } from './learningPath.service';

export class AssessmentService {
  private learningPathService = new LearningPathService();

  async getAssessments(userId: string) {
    return [];
  }

  /**
   * Evidence-based skill proficiency updating:
   * Passed assessment -> Increments skill proficiency (+1 level up to max 5) as evidence of mastery.
   * Failed assessment -> Identifies skill weakness, maintains level, and triggers path adaptation for reinforcement.
   */
  async submitAssessment(userId: string, data: any) {
    const { skillId, passed, scorePercentage } = data;
    const profile = await LearnerProfile.findOne({ userId });

    let updatedLevel = 1;
    let feedback = '';

    if (profile) {
      profile.currentSkills = profile.currentSkills || [];
      const skillIdx = profile.currentSkills.findIndex(s => s.skillId?.toString() === skillId?.toString());
      
      if (skillIdx > -1) {
        const currentLevel = profile.currentSkills[skillIdx].proficiencyLevel || 1;
        if (passed) {
          updatedLevel = Math.min(5, currentLevel + 1);
          profile.currentSkills[skillIdx].proficiencyLevel = updatedLevel;
          profile.currentSkills[skillIdx].lastAssessedAt = new Date();
          feedback = `Assessment Passed (${scorePercentage || 85}%). Skill level increased to ${updatedLevel}/5.`;
        } else {
          updatedLevel = currentLevel;
          feedback = `Assessment Needs Improvement (${scorePercentage || 45}%). Reinforcement content recommended.`;
        }
      } else {
        updatedLevel = passed ? 2 : 1;
        profile.currentSkills.push({
          skillId,
          proficiencyLevel: updatedLevel,
          lastAssessedAt: new Date()
        });
        feedback = passed ? 'Passed initial assessment.' : 'Identified foundational gap.';
      }

      await profile.save();
    }

    // Trigger event-driven adaptive learning path recalculation
    await this.learningPathService.adaptPathOnEvent(userId, 'assessment_submitted');

    return {
      passed: Boolean(passed),
      scorePercentage: scorePercentage || (passed ? 85 : 45),
      newLevel: updatedLevel,
      feedback
    };
  }

  async getMilestones(userId: string) {
    return [];
  }

  async getAssessmentDetail(id: string) {
    return { id, title: 'Skill Assessment Checkpoint' };
  }
}
