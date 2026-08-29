import React from 'react';
import { MoreHorizontal, Target, Calendar, Clock } from 'lucide-react';
import { cn } from '@/utils/cn';

interface GoalCardProps {
  title: string;
  role: string;
  progress: number;
  targetDate: string;
  status: 'active' | 'completed' | 'paused';
  priority: 'high' | 'medium' | 'low';
}

export const GoalCard: React.FC<GoalCardProps> = ({ title, role, progress, targetDate, status, priority }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className={cn(
              "text-xs px-2.5 py-0.5 rounded-full font-medium",
              status === 'active' ? "bg-indigo-50 text-indigo-700" :
              status === 'completed' ? "bg-emerald-50 text-emerald-700" :
              "bg-gray-100 text-gray-700"
            )}>
              {status.toUpperCase()}
            </span>
            <span className={cn(
              "text-xs px-2.5 py-0.5 rounded-full font-medium border",
              priority === 'high' ? "border-rose-200 text-rose-700 bg-rose-50" :
              priority === 'medium' ? "border-amber-200 text-amber-700 bg-amber-50" :
              "border-emerald-200 text-emerald-700 bg-emerald-50"
            )}>
              {priority} priority
            </span>
          </div>
          <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          <p className="text-sm text-gray-500 mt-1 flex items-center">
            <Target className="w-4 h-4 mr-1" /> Target Role: {role}
          </p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 p-1">
          <MoreHorizontal className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-6">
        <div className="flex justify-between text-sm mb-1.5">
          <span className="font-medium text-gray-700">Progress</span>
          <span className="font-medium text-gray-900">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
        <div className="flex items-center">
          <Calendar className="w-4 h-4 mr-1.5" />
          Target: {targetDate}
        </div>
        <div className="flex items-center text-indigo-600 font-medium hover:text-indigo-700 cursor-pointer">
          View Path <Clock className="w-4 h-4 ml-1.5" />
        </div>
      </div>
    </div>
  );
};
