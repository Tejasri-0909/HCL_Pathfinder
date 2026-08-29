import React from 'react';
import { Code, Clock, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface ProjectCardProps {
  id: string;
  title: string;
  difficulty: string;
  hours: number;
  skills: string[];
  tasksCount: number;
  status?: string;
  onStart?: (id: string) => void;
  isStarting?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  id,
  title,
  difficulty,
  hours,
  skills,
  tasksCount,
  status = 'not-started',
  onStart,
  isStarting = false,
}) => {
  const isCompleted = status === 'completed';
  const isInProgress = status === 'in-progress';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col h-full hover:border-indigo-200 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-indigo-50 rounded-lg text-indigo-600">
          <Code className="w-6 h-6" />
        </div>
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-md capitalize ${
            difficulty?.toLowerCase() === 'beginner'
              ? 'bg-emerald-50 text-emerald-700'
              : difficulty?.toLowerCase() === 'intermediate'
              ? 'bg-amber-50 text-amber-700'
              : 'bg-rose-50 text-rose-700'
          }`}
        >
          {difficulty}
        </span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{title}</h3>

      <div className="flex items-center text-sm text-gray-500 mb-6 space-x-4">
        <span className="flex items-center"><Clock className="w-4 h-4 mr-1.5" /> {hours}h est.</span>
        <span className="flex items-center"><CheckCircle className="w-4 h-4 mr-1.5" /> {tasksCount} deliverables</span>
      </div>

      <div className="mb-6 flex-1">
        <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Skills Applied</h4>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <Button
        onClick={() => onStart?.(id)}
        disabled={isStarting}
        className={`w-full font-medium transition-colors ${
          isCompleted
            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
            : isInProgress
            ? 'bg-indigo-600 text-white hover:bg-indigo-700'
            : 'bg-white border border-gray-200 text-gray-800 hover:bg-gray-50'
        }`}
      >
        {isStarting ? (
          <span className="flex items-center justify-center">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Starting...
          </span>
        ) : isCompleted ? (
          'Completed'
        ) : isInProgress ? (
          'Continue Project'
        ) : (
          'Start Project'
        )}
      </Button>
    </div>
  );
};
