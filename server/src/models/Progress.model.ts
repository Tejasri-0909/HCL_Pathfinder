import mongoose, { Schema, Document } from 'mongoose';

export interface IProgress extends Document {
  userId: mongoose.Types.ObjectId;
  courseId?: mongoose.Types.ObjectId;
  projectId?: mongoose.Types.ObjectId;
  learningPathId?: mongoose.Types.ObjectId;
  type: 'course' | 'project';
  status: 'not-started' | 'in-progress' | 'completed' | 'dropped';
  completionPercentage: number;
  moduleProgress: { moduleIndex: number; status: 'not-started' | 'in-progress' | 'completed'; completedAt?: Date }[];
  timeSpentHours: number;
  startedAt?: Date;
  completedAt?: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProgressSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    projectId: { type: Schema.Types.ObjectId, ref: 'Project' },
    learningPathId: { type: Schema.Types.ObjectId, ref: 'LearningPath' },
    type: { type: String, enum: ['course', 'project'], default: 'course' },
    status: { type: String, enum: ['not-started', 'in-progress', 'completed', 'dropped'], default: 'not-started' },
    completionPercentage: { type: Number, default: 0, min: 0, max: 100 },
    moduleProgress: [
      {
        moduleIndex: { type: Number },
        status: { type: String, enum: ['not-started', 'in-progress', 'completed'] },
        completedAt: { type: Date },
      },
    ],
    timeSpentHours: { type: Number, default: 0 },
    startedAt: { type: Date },
    completedAt: { type: Date },
    notes: { type: String },
  },
  { timestamps: true }
);

ProgressSchema.index({ userId: 1, courseId: 1 }, { sparse: true });
ProgressSchema.index({ userId: 1, projectId: 1 }, { sparse: true });
ProgressSchema.index({ userId: 1, status: 1 });
ProgressSchema.index({ learningPathId: 1 }, { sparse: true });

export const Progress = mongoose.model<IProgress>('Progress', ProgressSchema);

export default Progress;
