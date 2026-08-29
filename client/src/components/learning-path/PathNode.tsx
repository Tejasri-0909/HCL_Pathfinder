import React from 'react';
import { Book, Code, Trophy, Lock, Check, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface PathNodeProps {
  id: string;
  type: 'course' | 'project' | 'milestone';
  title: string;
  status: 'completed' | 'current' | 'locked';
  estimatedHours: number;
  description: string;
  isLast?: boolean;
}

export const PathNode: React.FC<PathNodeProps> = ({ 
  type, title, status, estimatedHours, description, isLast 
}) => {
  const getIcon = () => {
    if (status === 'locked') return <Lock className="w-5 h-5 text-gray-400" />;
    if (status === 'completed') return <Check className="w-5 h-5 text-white" />;
    
    switch (type) {
      case 'course': return <Book className="w-5 h-5 text-indigo-600" />;
      case 'project': return <Code className="w-5 h-5 text-indigo-600" />;
      case 'milestone': return <Trophy className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getStatusClasses = () => {
    switch (status) {
      case 'completed': return 'bg-emerald-500 border-emerald-500 shadow-emerald-200';
      case 'current': return 'bg-white border-indigo-600 shadow-indigo-100 ring-4 ring-indigo-50';
      case 'locked': return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="relative z-10 flex items-start group">
      <div className={cn(
        "flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 flex items-center justify-center shadow-md transition-all duration-300",
        getStatusClasses()
      )}>
        {getIcon()}
      </div>
      
      <div className={cn(
        "ml-6 flex-1 bg-white p-5 rounded-xl border transition-all duration-300",
        status === 'current' ? "border-indigo-200 shadow-md ring-1 ring-indigo-50" : "border-gray-100 shadow-sm",
        status === 'locked' && "opacity-75"
      )}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
          <div>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 block">
              {type}
            </span>
            <h3 className={cn(
              "text-lg font-bold",
              status === 'locked' ? "text-gray-500" : "text-gray-900"
            )}>
              {title}
            </h3>
          </div>
          <div className="flex items-center text-sm font-medium text-gray-500 mt-2 sm:mt-0 bg-gray-50 px-3 py-1 rounded-lg">
            <Clock className="w-4 h-4 mr-1.5" />
            {estimatedHours}h
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
          {description}
        </p>
        
        {status === 'current' && (
          <div className="mt-4 pt-4 border-t border-gray-100 flex gap-3">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Start Learning
            </button>
            <button className="bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              View Details
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
