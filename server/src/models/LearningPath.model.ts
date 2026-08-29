import mongoose, { Schema, Document } from 'mongoose';

export interface ILearningPathNode {
  type: 'course' | 'project' | 'assessment' | 'milestone';
  referenceId: mongoose.Types.ObjectId;
  title: string;
  order: number;
  phase?: 'foundation' | 'intermediate' | 'advanced' | 'capstone' | 'checkpoint';
  status: 'locked' | 'available' | 'in-progress' | 'completed' | 'skipped';
  reason: string;
  dependencies: mongoose.Types.ObjectId[];
  estimatedHours?: number;
  startedAt?: Date;
  completedAt?: Date;
}

export interface ILearningPath extends Document {
  userId: mongoose.Types.ObjectId;
  goalId: mongoose.Types.ObjectId;
  title: string;
  status: 'active' | 'completed' | 'paused';
  nodes: ILearningPathNode[];
  estimatedTotalHours: number;
  completionPercentage: number;
  lastGeneratedAt?: Date;
  version: number;
  createdAt: Date;
  updatedAt: Date;
}

const LearningPathSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    goalId: { type: Schema.Types.ObjectId, ref: 'Goal', required: true },
    title: { type: String, required: true },
    status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
    nodes: [
      {
        type: { type: String, enum: ['course', 'project', 'assessment', 'milestone'], required: true },
        referenceId: { type: Schema.Types.ObjectId, required: true },
        title: { type: String, required: true },
        order: { type: Number, required: true },
        phase: { type: String, enum: ['foundation', 'intermediate', 'advanced', 'capstone', 'checkpoint'] },
        status: { type: String, enum: ['locked', 'available', 'in-progress', 'completed', 'skipped'], default: 'locked' },
        reason: { type: String, required: true },
        dependencies: [{ type: Schema.Types.ObjectId }],
        estimatedHours: { type: Number },
        startedAt: { type: Date },
        completedAt: { type: Date },
      },
    ],
    estimatedTotalHours: { type: Number, default: 0 },
    completionPercentage: { type: Number, default: 0, min: 0, max: 100 },
    lastGeneratedAt: { type: Date },
    version: { type: Number, default: 1 },
  },
  { timestamps: true }
);

LearningPathSchema.index({ userId: 1 });
LearningPathSchema.index({ userId: 1, status: 1 });
LearningPathSchema.index({ goalId: 1 });

export const LearningPath = mongoose.model<ILearningPath>('LearningPath', LearningPathSchema);

export default LearningPath;
