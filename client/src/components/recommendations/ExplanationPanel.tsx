import React from 'react';

const FACTORS = [
  { name: 'Skill Gap Addressed', score: 95, color: 'bg-emerald-500' },
  { name: 'Goal Alignment', score: 88, color: 'bg-blue-500' },
  { name: 'Prerequisites Met', score: 100, color: 'bg-indigo-500' },
  { name: 'Difficulty Match', score: 85, color: 'bg-amber-500' },
];

export const ExplanationPanel: React.FC = () => {
  return (
    <div>
      <h4 className="text-sm font-bold text-gray-900 mb-4">Recommendation Breakdown</h4>
      <div className="space-y-4">
        {FACTORS.map(factor => (
          <div key={factor.name}>
            <div className="flex justify-between text-xs font-medium text-gray-600 mb-1">
              <span>{factor.name}</span>
              <span>{factor.score}%</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-1.5">
              <div 
                className={`${factor.color} h-1.5 rounded-full`} 
                style={{ width: `${factor.score}%` }} 
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-indigo-50/50 rounded-lg border border-indigo-100 text-sm text-gray-700">
        <strong>AI Insight:</strong> This course perfectly targets your identified gap in React Hooks while maintaining an intermediate difficulty level that matches your recent learning velocity.
      </div>
    </div>
  );
};
