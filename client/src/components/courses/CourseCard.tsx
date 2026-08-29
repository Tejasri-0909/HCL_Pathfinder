import React from 'react';
import { Star, Clock, BookOpen } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/cn';

interface CourseCardProps {
  title: string;
  provider: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  rating: number;
  hours: number;
  image?: string;
  tags?: string[];
  onActionClick?: () => void;
  actionText?: string;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  title, provider, difficulty, rating, hours, image, tags = [], onActionClick, actionText = 'View Course'
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
      <div className="h-40 bg-gray-200 relative">
        {image ? (
          <img src={image} alt={title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
            <BookOpen className="w-12 h-12 text-indigo-300" />
          </div>
        )}
        <div className="absolute top-3 right-3">
          <span className={cn(
            "text-xs font-bold px-2 py-1 rounded-lg backdrop-blur-md bg-white/90 shadow-sm",
            difficulty === 'Beginner' ? "text-emerald-700" :
            difficulty === 'Intermediate' ? "text-amber-700" : "text-rose-700"
          )}>
            {difficulty}
          </span>
        </div>
      </div>
      
      <div className="p-5 flex-1 flex flex-col">
        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 block">{provider}</span>
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 leading-tight">{title}</h3>
        
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
          <div className="flex items-center">
            <Star className="w-4 h-4 text-amber-400 fill-current mr-1" />
            <span className="font-medium">{rating}</span>
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 text-gray-400 mr-1" />
            <span>{hours}h</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="text-xs bg-gray-50 text-gray-400 px-2 py-1 rounded-md">+{tags.length - 3}</span>
          )}
        </div>
        
        <Button onClick={onActionClick} className="w-full bg-white border border-gray-200 text-gray-800 hover:bg-gray-50">
          {actionText}
        </Button>
      </div>
    </div>
  );
};
