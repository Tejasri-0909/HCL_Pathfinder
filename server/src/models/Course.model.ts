import mongoose, { Schema, Document } from 'mongoose';

export interface ICourseModule {
  title: string;
  description?: string;
  estimatedHours?: number;
  order: number;
}

export interface ICourse extends Document {
  title: string;
  slug: string;
  description: string;
  provider: string;
  url?: string;
  thumbnail?: string;
  category: string;
  subcategory?: string;
  difficultyLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  estimatedHours: number;
  skillsTaught: { skillId: mongoose.Types.ObjectId; proficiencyGained: number }[];
  prerequisites: { skillId: mongoose.Types.ObjectId; minimumLevel: number }[];
  prerequisiteCourses: mongoose.Types.ObjectId[];
  tags: string[];
  rating: number;
  totalRatings: number;
  careerPaths: string[];
  modules: ICourseModule[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    provider: { type: String, required: true },
    url: { type: String },
    thumbnail: { type: String },
    category: { type: String, required: true },
    subcategory: { type: String },
    difficultyLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced', 'expert'],
      required: true,
    },
    estimatedHours: { type: Number, required: true, min: 0.5 },
    skillsTaught: [
      {
        skillId: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
        proficiencyGained: { type: Number, required: true, min: 1, max: 5 },
      },
    ],
    prerequisites: [
      {
        skillId: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
        minimumLevel: { type: Number, required: true, min: 1, max: 5 },
      },
    ],
    prerequisiteCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
    tags: [{ type: String }],
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalRatings: { type: Number, default: 0 },
    careerPaths: [{ type: String }],
    modules: [
      {
        title: { type: String, required: true },
        description: { type: String },
        estimatedHours: { type: Number },
        order: { type: Number, required: true },
      },
    ],
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

CourseSchema.index({ category: 1 });
CourseSchema.index({ difficultyLevel: 1 });
CourseSchema.index({ 'skillsTaught.skillId': 1 });
CourseSchema.index({ careerPaths: 1 });
CourseSchema.index({ tags: 1 });
CourseSchema.index({ title: 'text', description: 'text' });

export const Course = mongoose.model<ICourse>('Course', CourseSchema);

export default Course;
