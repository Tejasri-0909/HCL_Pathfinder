import React from 'react';
import { cn } from '@/utils/cn';

interface SkillMatrixProps {
  skills: { name: string; current: number; target: number }[];
}

export const SkillMatrix: React.FC<SkillMatrixProps> = ({ skills }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-6">Skill Gap Analysis</h3>
      
      <div className="space-y-5">
        {skills.map((skill) => {
          const gap = skill.target - skill.current;
          return (
            <div key={skill.name} className="flex items-center">
              <div className="w-1/3">
                <span className="font-medium text-gray-800">{skill.name}</span>
                {gap > 0 && (
                  <span className="ml-2 text-xs font-bold text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">
                    Gap: {gap}
                  </span>
                )}
              </div>
              
              <div className="flex-1 flex items-center space-x-1 border-l pl-4 border-gray-100">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div key={level} className="relative w-8 h-8 flex items-center justify-center">
                    {/* Background dot */}
                    <div className="w-3 h-3 rounded-full bg-gray-200 absolute" />
                    
                    {/* Current level dot */}
                    {level <= skill.current && (
                      <div className="w-3 h-3 rounded-full bg-indigo-600 absolute z-10" />
                    )}
                    
                    {/* Target outline */}
                    {level > skill.current && level <= skill.target && (
                      <div className="w-4 h-4 rounded-full border-2 border-dashed border-rose-400 absolute z-10" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-8 pt-4 border-t border-gray-100 flex items-center space-x-6 text-sm text-gray-500">
        <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-indigo-600 mr-2" /> Current Level</div>
        <div className="flex items-center"><div className="w-4 h-4 rounded-full border-2 border-dashed border-rose-400 mr-2" /> Target Level</div>
      </div>
    </div>
  );
};
