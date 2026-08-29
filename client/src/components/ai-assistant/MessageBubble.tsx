import React from 'react';
import { Bot, User } from 'lucide-react';
import { cn } from '@/utils/cn';

interface MessageBubbleProps {
  role: 'user' | 'assistant';
  content: string;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ role, content }) => {
  const isAI = role === 'assistant';
  
  return (
    <div className={cn("flex max-w-[85%]", isAI ? "mr-auto" : "ml-auto flex-row-reverse")}>
      <div className={cn(
        "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-1",
        isAI ? "bg-indigo-100 text-indigo-600 mr-3" : "bg-gray-200 text-gray-600 ml-3"
      )}>
        {isAI ? <Bot size={18} /> : <User size={18} />}
      </div>
      
      <div className={cn(
        "p-4 rounded-2xl shadow-sm text-sm leading-relaxed",
        isAI 
          ? "bg-white border border-gray-100 rounded-tl-sm text-gray-800" 
          : "bg-indigo-600 text-white rounded-tr-sm"
      )}>
        {content}
      </div>
    </div>
  );
};
