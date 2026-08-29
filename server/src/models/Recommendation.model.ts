import mongoose, { Schema, Document } from 'mongoose';

export interface IRecommendation extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'course' | 'project' | 'skill' | 'resource';
  referenceId: mongoose.Types.ObjectId;
  score: number;
  scoreBreakdown: {
    skillGapScore: number;
    contentSimilarityScore: number;
    prerequisiteReadiness: number;
    careerRelevance: number;
    difficultyMatch: number;
    feedbackAdjustment: number;
  };
  reason: string;
  reasonFactors: { factor: string; detail: string; weight: number }[];
  status: 'active' | 'accepted' | 'dismissed' | 'expired';
  generatedAt: Date;
  expiresAt?: Date;
}

const RecommendationSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['course', 'project', 'skill', 'resource'], required: true },
    referenceId: { type: Schema.Types.ObjectId, required: true },
    score: { type: Number, required: true, min: 0, max: 1 },
    scoreBreakdown: {
      skillGapScore: { type: Number, default: 0 },
      contentSimilarityScore: { type: Number, default: 0 },
      prerequisiteReadiness: { type: Number, default: 0 },
      careerRelevance: { type: Number, default: 0 },
      difficultyMatch: { type: Number, default: 0 },
      feedbackAdjustment: { type: Number, default: 0 },
    },
    reason: { type: String, required: true },
    reasonFactors: [
      {
        factor: { type: String },
        detail: { type: String },
        weight: { type: Number },
      },
    ],
    status: { type: String, enum: ['active', 'accepted', 'dismissed', 'expired'], default: 'active' },
    generatedAt: { type: Date, default: Date.now },
    expiresAt: { type: Date },
  }
);

RecommendationSchema.index({ userId: 1, status: 1 });
RecommendationSchema.index({ userId: 1, type: 1 });
RecommendationSchema.index({ userId: 1, score: -1 });

export const Recommendation = mongoose.model<IRecommendation>('Recommendation', RecommendationSchema);

export default Recommendation;
