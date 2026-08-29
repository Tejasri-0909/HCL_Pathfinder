import React from 'react';
import { cn } from '@/utils/cn';
import { Target } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';

export interface UserSkillItem {
  skillId?: any;
  name?: string;
  proficiencyLevel?: number;
  level?: number;
  category?: string;
}

interface SkillsDisplayProps {
  skills?: UserSkillItem[];
}

export const SkillsDisplay: React.FC<SkillsDisplayProps> = ({ skills = [] }) => {
  const navigate = useNavigate();

  if (skills.length === 0) {
    return (
      <div className="text-center py-12 px-4 border border-dashed border-gray-200 rounded-xl bg-gray-50/50">
        <Target className="w-10 h-10 text-gray-400 mx-auto mb-3" />
        <h4 className="text-sm font-semibold text-gray-900 mb-1">No Skills Assessed Yet</h4>
        <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
          Add your current technical skills and proficiency levels to receive accurate skill-gap analysis.
        </p>
        <Button onClick={() => navigate('/skills')} className="bg-indigo-600 text-white text-sm">
          Assess Your Skills
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {skills.map((s, idx) => {
        const name = s.name || s.skillId?.name || `Skill ${idx + 1}`;
        const category = s.category || s.skillId?.category || 'Technical';
        const lvl = s.proficiencyLevel || s.level || 1;

        return (
          <div key={idx} className="bg-white p-4 rounded-lg border border-gray-100 flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-4 w-1/3">
              <h4 className="font-medium text-gray-900">{name}</h4>
              <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full">{category}</span>
            </div>
            
            <div className="flex-1 max-w-md mx-4">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div 
                    key={level} 
                    className={cn(
                      "h-2 w-full rounded-full transition-colors",
                      level <= lvl ? "bg-indigo-600" : "bg-gray-200"
                    )}
                  />
                ))}
              </div>
            </div>
            
            <div className="w-16 text-right">
              <span className="text-sm font-semibold text-gray-700">{lvl}/5</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
