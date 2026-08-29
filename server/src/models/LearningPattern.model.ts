import mongoose, { Schema, Document } from 'mongoose';

export interface ILearningPattern extends Document {
  userId: mongoose.Types.ObjectId;
  pace: 'slow' | 'moderate' | 'fast';
  consistencyScore: number; // 0 - 100
  preferredDifficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  preferredContentTypes: string[];
  preferredCategories: string[];
  completionRate: number; // 0 - 100%
  averageProgressVelocity: number; // hrs/week
  assessmentStrength: number; // 0 - 100%
  abandonmentRate: number; // 0 - 100%
  projectPreference: number; // 0 - 1.0 multiplier
  lastActiveAt: Date;
  updatedAt: Date;
}

const LearningPatternSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
    pace: { type: String, enum: ['slow', 'moderate', 'fast'], default: 'moderate' },
    consistencyScore: { type: Number, default: 75, min: 0, max: 100 },
    preferredDifficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
    preferredContentTypes: [{ type: String }],
    preferredCategories: [{ type: String }],
    completionRate: { type: Number, default: 80, min: 0, max: 100 },
    averageProgressVelocity: { type: Number, default: 5 },
    assessmentStrength: { type: Number, default: 80, min: 0, max: 100 },
    abandonmentRate: { type: Number, default: 10, min: 0, max: 100 },
    projectPreference: { type: Number, default: 0.5, min: 0, max: 1 },
    lastActiveAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

export const LearningPattern = mongoose.model<ILearningPattern>('LearningPattern', LearningPatternSchema);
export default LearningPattern;
