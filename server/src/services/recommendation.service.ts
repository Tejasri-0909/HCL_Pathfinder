import Recommendation from '../models/Recommendation.model';
import LearnerProfile from '../models/LearnerProfile.model';
import Goal from '../models/Goal.model';
import Course from '../models/Course.model';
import Project from '../models/Project.model';
import Feedback from '../models/Feedback.model';
import { RecommendationEngine } from '../ai/engine/RecommendationEngine';
import { SkillGapStrategy } from '../ai/engine/strategies/SkillGapStrategy';
import { PrerequisiteStrategy } from '../ai/engine/strategies/PrerequisiteStrategy';
import { CareerPathStrategy } from '../ai/engine/strategies/CareerPathStrategy';
import { ContentSimilarityStrategy } from '../ai/engine/strategies/ContentSimilarityStrategy';
import { FeedbackStrategy } from '../ai/engine/strategies/FeedbackStrategy';
import { RecommendationContext } from '../ai/engine/strategies/IRecommendationStrategy';

export class RecommendationService {
  private engine: RecommendationEngine;

  constructor() {
    this.engine = new RecommendationEngine([
      new SkillGapStrategy(),
      new PrerequisiteStrategy(),
      new CareerPathStrategy(),
      new ContentSimilarityStrategy(),
      new FeedbackStrategy(),
    ]);
  }

  async getRecommendations(userId: string) {
    const rawRecs = await Recommendation.find({ userId, status: 'active' }).sort({ score: -1 }).lean();

    const populatedRecs = await Promise.all(
      rawRecs.map(async (r: any) => {
        let title = 'Recommended Learning Item';
        let provider = 'PathFinder AI';
        let category = 'General';
        let difficulty = 'Intermediate';
        let estimatedHours = 10;
        let tags: string[] = [];

        if (r.type === 'course') {
          const course = await Course.findById(r.referenceId).lean();
          if (course) {
            title = course.title;
            provider = course.provider || 'PathFinder AI';
            category = course.category || 'Engineering';
            difficulty = (course.difficultyLevel as any) || 'Intermediate';
            estimatedHours = course.estimatedHours || 15;
            tags = course.tags || [category];
          }
        } else if (r.type === 'project') {
          const project = await Project.findById(r.referenceId).lean();
          if (project) {
            title = project.title;
            provider = 'Hands-on Capstone Project';
            category = 'Applied Project';
            difficulty = (project.difficultyLevel as any) || 'Advanced';
            estimatedHours = project.estimatedHours || 20;
            tags = project.careerPaths || ['Project'];
          }
        }

        return {
          ...r,
          courseId: r.referenceId,
          title,
          provider,
          category,
          difficulty,
          estimatedHours,
          tags,
        };
      })
    );

    return populatedRecs;
  }

  async generateRecommendations(userId: string) {
    const profile = await LearnerProfile.findOne({ userId });
    const goal = await Goal.findOne({ userId, status: 'active' });
    const rawFeedback = await Feedback.find({ userId }).lean();

    if (!profile) throw new Error('Learner profile not found for authenticated user');

    const currentSkillsMap = new Map<string, number>();
    (profile.currentSkills || []).forEach((s: any) => {
      currentSkillsMap.set(s.skillId.toString(), s.proficiencyLevel);
    });

    const targetSkillsMap = new Map<string, number>();
    if (goal && goal.requiredSkills) {
      (goal.requiredSkills as any[]).forEach((s: any) => {
        targetSkillsMap.set(s.skillId.toString(), s.targetLevel);
      });
    }

    const feedbackHistory = rawFeedback.map((f: any) => ({
      targetId: f.targetId ? f.targetId.toString() : '',
      sentiment: f.sentiment,
      rating: f.rating,
      action: f.comment,
    }));

    const context: RecommendationContext = {
      userId,
      currentSkills: currentSkillsMap,
      targetSkills: targetSkillsMap,
      completedCourseIds: new Set((profile.completedCourses || []).map((id: any) => id.toString())),
      careerPath: goal?.careerPath || '',
      targetRole: goal?.targetRole || '',
      availableHoursPerWeek: profile.availableHoursPerWeek || 10,
      learningStyle: profile.preferredLearningStyle || 'mixed',
      feedbackHistory,
    };

    const allCourses = await Course.find({ $or: [{ isActive: true }, { isActive: { $exists: false } }] }).lean();
    const allProjects = await Project.find({ $or: [{ isActive: true }, { isActive: { $exists: false } }] }).lean();

    const scoredCandidates = await this.engine.generateRecommendations(context, allCourses, allProjects);

    // Deactivate old active recommendations
    await Recommendation.updateMany({ userId, status: 'active' }, { status: 'expired' });

    const newDocs = scoredCandidates.slice(0, 15).map((candidate: any) => {
      const topFactor = candidate.factors[0]?.detail || `Recommended for your active goal as ${goal?.targetRole || 'Engineering Leader'}.`;
      const strategyScores = candidate.strategyScores || {};

      const skillGapScore = Math.round((strategyScores['SkillGap'] ?? 0.15) * 1000) / 1000;
      const contentSimilarityScore = Math.round((strategyScores['CourseContentIntelligenceNLP'] ?? 0.5) * 1000) / 1000;
      const prerequisiteReadiness = Math.round((strategyScores['Prerequisite'] ?? 1.0) * 1000) / 1000;
      const careerRelevance = Math.round((strategyScores['CareerPath'] ?? 0.5) * 1000) / 1000;
      const feedbackAdjustment = Math.round((strategyScores['FeedbackSignal'] ?? 0.5) * 1000) / 1000;
      const difficultyMatch = 0.8;

      return {
        userId,
        type: candidate.itemType,
        referenceId: candidate.itemId,
        score: Math.min(1.0, Math.max(0.0, candidate.score)),
        scoreBreakdown: {
          skillGapScore,
          contentSimilarityScore,
          prerequisiteReadiness,
          careerRelevance,
          difficultyMatch,
          feedbackAdjustment,
        },
        reason: topFactor,
        reasonFactors: candidate.factors,
        status: 'active',
        generatedAt: new Date(),
      };
    });

    if (newDocs.length > 0) {
      await Recommendation.insertMany(newDocs);
    }

    return this.getRecommendations(userId);
  }

  async explainRecommendation(userId: string, recommendationId: string) {
    const recommendation = await Recommendation.findOne({ _id: recommendationId, userId });
    if (!recommendation) throw new Error('Recommendation not found');

    return {
      recommendationId: recommendation._id,
      reason: recommendation.reason,
      factors: recommendation.reasonFactors,
      scoreBreakdown: recommendation.scoreBreakdown,
    };
  }

  async updateStatus(userId: string, recommendationId: string, status: string) {
    return Recommendation.findOneAndUpdate({ _id: recommendationId, userId }, { status }, { new: true });
  }
}
