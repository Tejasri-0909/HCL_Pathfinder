import mongoose, { Schema, Document } from 'mongoose';

export interface ICurrentSkill {
  skillId: mongoose.Types.ObjectId;
  proficiencyLevel: number;
  yearsOfExperience?: number;
  lastAssessedAt?: Date;
}

export interface ILearnerProfile extends Document {
  userId: mongoose.Types.ObjectId;
  currentSkills: ICurrentSkill[];
  interests: string[];
  preferredLearningStyle: 'visual' | 'reading' | 'hands-on' | 'video' | 'mixed';
  availableHoursPerWeek: number;
  educationLevel?: string;
  currentRole?: string;
  targetRole?: string;
  bio?: string;
  completedCourses: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const LearnerProfileSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    currentSkills: [
      {
        skillId: {
          type: Schema.Types.ObjectId,
          ref: 'Skill',
          required: true,
        },
        proficiencyLevel: {
          type: Number,
          required: true,
          min: 1,
          max: 5,
        },
        yearsOfExperience: {
          type: Number,
        },
        lastAssessedAt: {
          type: Date,
        },
      },
    ],
    interests: [
      {
        type: String,
      },
    ],
    preferredLearningStyle: {
      type: String,
      enum: ['visual', 'reading', 'hands-on', 'video', 'mixed'],
      default: 'mixed',
    },
    availableHoursPerWeek: {
      type: Number,
      default: 10,
      min: 1,
      max: 80,
    },
    educationLevel: {
      type: String,
    },
    currentRole: {
      type: String,
    },
    targetRole: {
      type: String,
    },
    bio: {
      type: String,
    },
    completedCourses: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Course',
      },
    ],
  },
  {
    timestamps: true,
  }
);

LearnerProfileSchema.index({ 'currentSkills.skillId': 1 });

export const LearnerProfile = mongoose.model<ILearnerProfile>('LearnerProfile', LearnerProfileSchema);

export default LearnerProfile;
