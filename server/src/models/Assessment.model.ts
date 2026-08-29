import mongoose, { Schema, Document } from 'mongoose';

export interface IAssessment extends Document {
  userId: mongoose.Types.ObjectId;
  type: 'skill-check' | 'milestone' | 'quiz' | 'self-assessment';
  title: string;
  skillId?: mongoose.Types.ObjectId;
  courseId?: mongoose.Types.ObjectId;
  learningPathId?: mongoose.Types.ObjectId;
  questions: { question: string; options: string[]; correctAnswer: string; userAnswer?: string; isCorrect?: boolean }[];
  score?: number;
  passed: boolean;
  skillLevelBefore?: number;
  skillLevelAfter?: number;
  feedback?: string;
  completedAt: Date;
  createdAt: Date;
}

const AssessmentSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['skill-check', 'milestone', 'quiz', 'self-assessment'], required: true },
    title: { type: String, required: true },
    skillId: { type: Schema.Types.ObjectId, ref: 'Skill' },
    courseId: { type: Schema.Types.ObjectId, ref: 'Course' },
    learningPathId: { type: Schema.Types.ObjectId, ref: 'LearningPath' },
    questions: [
      {
        question: { type: String, required: true },
        options: [{ type: String }],
        correctAnswer: { type: String, required: true },
        userAnswer: { type: String },
        isCorrect: { type: Boolean },
      },
    ],
    score: { type: Number, min: 0, max: 100 },
    passed: { type: Boolean, required: true },
    skillLevelBefore: { type: Number },
    skillLevelAfter: { type: Number },
    feedback: { type: String },
    completedAt: { type: Date, default: Date.now },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

AssessmentSchema.index({ userId: 1 });
AssessmentSchema.index({ userId: 1, skillId: 1 });
AssessmentSchema.index({ userId: 1, type: 1 });

export const Assessment = mongoose.model<IAssessment>('Assessment', AssessmentSchema);

export default Assessment;
