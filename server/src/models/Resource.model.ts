import mongoose, { Schema, Document } from 'mongoose';

export interface IResource extends Document {
  title: string;
  provider: string;
  url: string;
  category: string;
  skills: mongoose.Types.ObjectId[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  estimatedMinutes: number;
  type: 'documentation' | 'tutorial' | 'article' | 'video' | 'lab' | 'practice';
  description: string;
  isActive: boolean;
  createdAt: Date;
}

const ResourceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    provider: { type: String, required: true },
    url: { type: String, required: true },
    category: { type: String, required: true },
    skills: [{ type: Schema.Types.ObjectId, ref: 'Skill' }],
    difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
    estimatedMinutes: { type: Number, default: 30 },
    type: {
      type: String,
      enum: ['documentation', 'tutorial', 'article', 'video', 'lab', 'practice'],
      default: 'tutorial',
    },
    description: { type: String, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

ResourceSchema.index({ category: 1 });
ResourceSchema.index({ type: 1 });

export const Resource = mongoose.model<IResource>('Resource', ResourceSchema);
export default Resource;
