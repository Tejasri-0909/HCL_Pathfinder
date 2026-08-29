import React from 'react';
import { Trophy, Star } from 'lucide-react';
import { cn } from '@/utils/cn';

const MILESTONES = [
  { id: 1, title: 'First Course', completed: true },
  { id: 2, title: '7 Day Streak', completed: true },
  { id: 3, title: 'Skill Mastered', completed: false },
  { id: 4, title: 'Path Complete', completed: false },
];

export const MilestoneTracker: React.FC = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Milestones</h3>
        <span className="text-sm font-medium text-indigo-600">2 / 4 Earned</span>
      </div>
      
      <div className="space-y-4">
        {MILESTONES.map((milestone) => (
          <div key={milestone.id} className="flex items-center p-3 rounded-lg border border-gray-50 bg-gray-50/50">
            <div className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center mr-4",
              milestone.completed ? "bg-amber-100 text-amber-600" : "bg-gray-200 text-gray-400"
            )}>
              {milestone.completed ? <Trophy className="w-5 h-5" /> : <Star className="w-5 h-5" />}
            </div>
            <div>
              <h4 className={cn(
                "font-semibold",
                milestone.completed ? "text-gray-900" : "text-gray-500"
              )}>
                {milestone.title}
              </h4>
              <p className="text-xs text-gray-500">
                {milestone.completed ? 'Unlocked' : 'Locked'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
