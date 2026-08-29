import mongoose, { Schema, Document } from 'mongoose';

export interface IFeedback extends Document {
  userId: mongoose.Types.ObjectId;
  targetType: 'course' | 'project' | 'recommendation' | 'learning-path' | 'platform';
  targetId?: mongoose.Types.ObjectId;
  rating: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  comment?: string;
  tags: string[];
  isProcessed: boolean;
  createdAt: Date;
}

const FeedbackSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: { type: String, enum: ['course', 'project', 'recommendation', 'learning-path', 'platform'], required: true },
    targetId: { type: Schema.Types.ObjectId },
    rating: { type: Number, required: true, min: 1, max: 5 },
    sentiment: { type: String, enum: ['positive', 'neutral', 'negative'], required: true },
    comment: { type: String },
    tags: [{ type: String }],
    isProcessed: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

FeedbackSchema.index({ userId: 1 });
FeedbackSchema.index({ targetType: 1, targetId: 1 });
FeedbackSchema.index({ isProcessed: 1 });

export const Feedback = mongoose.model<IFeedback>('Feedback', FeedbackSchema);

export default Feedback;
