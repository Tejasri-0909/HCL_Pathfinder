import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  name: string;
  slug: string;
  category: string;
  description: string;
  parentSkillId?: mongoose.Types.ObjectId;
  relatedSkills: mongoose.Types.ObjectId[];
  difficultyToLearn: number;
  isCore: boolean;
  createdAt: Date;
}

const SkillSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    category: {
      type: String,
      default: 'General',
    },
    description: {
      type: String,
      default: 'Technical skill requirement.',
    },
    parentSkillId: {
      type: Schema.Types.ObjectId,
      ref: 'Skill',
    },
    relatedSkills: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    difficultyToLearn: {
      type: Number,
      default: 3,
      min: 1,
      max: 5,
    },
    isCore: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

SkillSchema.index({ category: 1 });

export const Skill = mongoose.model<ISkill>('Skill', SkillSchema);

export default Skill;
