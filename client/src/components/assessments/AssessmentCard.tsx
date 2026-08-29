import React from 'react';
import { BrainCircuit, ChevronRight } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const AssessmentCard: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-6 text-white shadow-lg">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-2 text-indigo-100">
            <BrainCircuit className="w-5 h-5" />
            <span className="font-medium text-sm">Skill Check</span>
          </div>
          <h3 className="text-xl font-bold mb-2">Take a Skill Assessment</h3>
          <p className="text-indigo-100 text-sm max-w-sm mb-6 leading-relaxed">
            Validate your current skills to get more accurate course recommendations and skip what you already know.
          </p>
        </div>
        <div className="hidden sm:block opacity-20">
          <BrainCircuit className="w-24 h-24" />
        </div>
      </div>
      <Button className="bg-white text-indigo-700 hover:bg-gray-50 border-none px-6">
        Start Assessment <ChevronRight className="w-4 h-4 ml-2" />
      </Button>
    </div>
  );
};
