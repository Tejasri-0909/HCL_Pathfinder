import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/common/Input';
import { cn } from '@/utils/cn';

const CAREER_PATHS = [
  { id: '1', title: 'Frontend Developer', category: 'Engineering' },
  { id: '2', title: 'Backend Developer', category: 'Engineering' },
  { id: '3', title: 'Full Stack Developer', category: 'Engineering' },
  { id: '4', title: 'Data Scientist', category: 'Data Science' },
  { id: '5', title: 'DevOps Engineer', category: 'Cloud Infrastructure' },
  { id: '6', title: 'Product Manager', category: 'Product' },
];

interface GoalSelectorProps {
  onSelectRole?: (role: string) => void;
  selectedRole?: string;
}

export const GoalSelector: React.FC<GoalSelectorProps> = ({ onSelectRole, selectedRole }) => {
  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input placeholder="Search career paths..." className="w-full pl-10" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {CAREER_PATHS.map((path) => (
          <div 
            key={path.id}
            onClick={() => onSelectRole?.(path.title)}
            className={cn(
              "p-4 border-2 rounded-xl cursor-pointer transition-all",
              selectedRole === path.title 
                ? "border-indigo-600 bg-indigo-50" 
                : "border-gray-100 hover:border-indigo-200 bg-white"
            )}
          >
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">
              {path.category}
            </span>
            <h4 className="font-semibold text-gray-900">{path.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
};
