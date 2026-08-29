import React, { useState } from 'react';
import { Sparkles, Check, X, ChevronDown, Clock, Award, Tag } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ExplanationPanel } from './ExplanationPanel';

interface RecommendationCardProps {
  title: string;
  type: 'course' | 'project';
  matchScore: number;
  reason: string;
  provider?: string;
  category?: string;
  difficulty?: string;
  estimatedHours?: number;
  tags?: string[];
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ 
  title, type, matchScore, reason, provider, category, difficulty, estimatedHours, tags = []
}) => {
  const [showExplanation, setShowExplanation] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);
  const [isAccepted, setIsAccepted] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-indigo-100 overflow-hidden relative group transition-all duration-200 hover:shadow-md">
      <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500" />
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span>Recommended {type}</span>
          </div>
          <div className="bg-indigo-50 text-indigo-700 text-sm font-bold px-3 py-1 rounded-full border border-indigo-100">
            {matchScore}% Match
          </div>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-1 leading-snug">{title}</h3>
        {provider && <p className="text-sm font-medium text-indigo-900/70 mb-3">{provider}</p>}

        <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mb-4">
          {difficulty && (
            <span className="flex items-center bg-gray-100 px-2.5 py-1 rounded-md text-gray-700 font-medium capitalize">
              <Award className="w-3.5 h-3.5 mr-1 text-gray-500" /> {difficulty}
            </span>
          )}
          {estimatedHours && (
            <span className="flex items-center bg-gray-100 px-2.5 py-1 rounded-md text-gray-700 font-medium">
              <Clock className="w-3.5 h-3.5 mr-1 text-gray-500" /> {estimatedHours} hrs
            </span>
          )}
          {category && (
            <span className="flex items-center bg-gray-100 px-2.5 py-1 rounded-md text-gray-700 font-medium">
              <Tag className="w-3.5 h-3.5 mr-1 text-gray-500" /> {category}
            </span>
          )}
        </div>

        <div className="text-gray-700 text-sm mb-6 leading-relaxed bg-indigo-50/50 p-4 rounded-lg border-l-2 border-indigo-300">
          <span className="font-semibold text-indigo-950">Why recommended: </span>
          {reason}
        </div>

        <div className="flex items-center justify-between pt-2">
          <button 
            onClick={() => setShowExplanation(!showExplanation)}
            className="text-indigo-600 text-sm font-semibold flex items-center hover:text-indigo-800 transition-colors"
          >
            Why this? <ChevronDown className={`w-4 h-4 ml-1 transition-transform ${showExplanation ? 'rotate-180' : ''}`} />
          </button>

          <div className="flex space-x-2">
            <Button 
              variant="outline" 
              onClick={() => setIsDismissed(true)}
              className="px-3 text-gray-500 hover:text-rose-600 hover:bg-rose-50 border-gray-200"
            >
              <X className="w-4 h-4" />
            </Button>
            <Button 
              onClick={() => setIsAccepted(true)}
              disabled={isAccepted}
              className={`${isAccepted ? 'bg-emerald-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'} px-4 font-medium`}
            >
              <Check className="w-4 h-4 mr-1.5" /> {isAccepted ? 'Accepted' : 'Accept'}
            </Button>
          </div>
        </div>

        {showExplanation && (
          <div className="mt-6 pt-6 border-t border-gray-100 animate-in fade-in slide-in-from-top-4 duration-300">
            <ExplanationPanel />
          </div>
        )}
      </div>
    </div>
  );
};
