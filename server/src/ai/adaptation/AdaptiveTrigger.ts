import { EventEmitter } from 'events';
import { logger } from '../../utils/logger';

class AdaptiveTrigger extends EventEmitter {
  constructor() {
    super();
  }

  handleCourseCompletion(userId: string, courseId: string) {
    logger.info(`Handling course completion for user ${userId}, course ${courseId}`);
    this.emit('COURSE_COMPLETED', { userId, courseId });
  }

  handleGoalChange(userId: string, goalId: string) {
    logger.info(`Handling goal change for user ${userId}, goal ${goalId}`);
    this.emit('GOAL_CHANGED', { userId, goalId });
  }

  handleFeedbackReceived(userId: string, feedback: any) {
    logger.info(`Handling feedback for user ${userId}`);
    this.emit('FEEDBACK_RECEIVED', { userId, feedback });
  }
  
  handleSkillUpdated(userId: string, skillId: string, newLevel: number) {
    logger.info(`Handling skill update for user ${userId}, skill ${skillId}`);
    this.emit('SKILL_UPDATED', { userId, skillId, newLevel });
  }
  
  handleAssessmentCompleted(userId: string, assessmentId: string, passed: boolean) {
    logger.info(`Handling assessment completed for user ${userId}`);
    this.emit('ASSESSMENT_COMPLETED', { userId, assessmentId, passed });
  }
}

export const adaptiveTrigger = new AdaptiveTrigger();
