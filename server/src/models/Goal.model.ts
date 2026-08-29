import mongoose, { Schema, Document } from 'mongoose';

export interface IGoal extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  careerPath: string;
  targetRole: string;
  requiredSkills: { skillId: mongoose.Types.ObjectId; targetLevel: number }[];
  targetDate?: Date;
  priority: 'high' | 'medium' | 'low';
  status: 'active' | 'paused' | 'completed' | 'abandoned';
  createdAt: Date;
  updatedAt: Date;
}

const GoalSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    careerPath: { type: String, required: true },
    targetRole: { type: String, required: true },
    requiredSkills: [
      {
        skillId: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
        targetLevel: { type: Number, required: true, min: 1, max: 5 },
      },
    ],
    targetDate: { type: Date },
    priority: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    status: { type: String, enum: ['active', 'paused', 'completed', 'abandoned'], default: 'active' },
  },
  { timestamps: true }
);

GoalSchema.index({ userId: 1 });
GoalSchema.index({ userId: 1, status: 1 });

export const Goal = mongoose.model<IGoal>('Goal', GoalSchema);

export default Goal;
