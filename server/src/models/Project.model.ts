import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  slug: string;
  description: string;
  difficultyLevel?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedHours: number;
  skillsRequired: { skillId: mongoose.Types.ObjectId; minimumLevel: number }[];
  skillsPracticed: mongoose.Types.ObjectId[];
  careerPaths: string[];
  prerequisites: mongoose.Types.ObjectId[];
  deliverables: string[];
  rubric?: string;
  tags: string[];
  isActive: boolean;
  createdAt: Date;
}

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    difficultyLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'] },
    estimatedHours: { type: Number, required: true, min: 1 },
    skillsRequired: [
      {
        skillId: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
        minimumLevel: { type: Number, required: true, min: 1, max: 5 },
      },
    ],
    skillsPracticed: [{ type: Schema.Types.ObjectId, ref: 'Skill' }],
    careerPaths: [{ type: String }],
    prerequisites: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    deliverables: [{ type: String }],
    rubric: { type: String },
    tags: [{ type: String }],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

ProjectSchema.index({ 'skillsRequired.skillId': 1 });
ProjectSchema.index({ careerPaths: 1 });

export const Project = mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
