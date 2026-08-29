import mongoose, { Schema, Document } from 'mongoose';

export interface IMessageItem {
  role: 'user' | 'assistant';
  content: string;
  contextUsed?: any;
  createdAt?: Date;
}

export interface IAIConversation extends Document {
  userId: mongoose.Types.ObjectId;
  messages: IMessageItem[];
  createdAt: Date;
  updatedAt: Date;
}

const AIConversationSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant'], required: true },
        content: { type: String, required: true },
        contextUsed: { type: Schema.Types.Mixed },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

export const AIConversation = mongoose.model<IAIConversation>('AIConversation', AIConversationSchema);
export default AIConversation;
