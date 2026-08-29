import React, { useState } from 'react';
import { Button } from '@/components/common/Button';
import { Save, Loader2 } from 'lucide-react';
import { profileService } from '@/services/profile.service';

const CATEGORIES = ['Programming Languages', 'Web Technologies', 'Databases', 'Cloud & DevOps'];

const SKILL_DATA = {
  'Programming Languages': ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go'],
  'Web Technologies': ['React', 'Node.js', 'HTML/CSS', 'GraphQL', 'Next.js'],
  'Databases': ['PostgreSQL', 'MongoDB', 'Redis', 'Elasticsearch'],
  'Cloud & DevOps': ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
};

interface SkillAssessmentGridProps {
  onSaveSuccess?: () => void;
}

export const SkillAssessmentGrid: React.FC<SkillAssessmentGridProps> = ({ onSaveSuccess }) => {
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleRating = (skill: string, val: number) => {
    setRatings(prev => ({ ...prev, [skill]: val }));
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      const skillsArray = Object.entries(ratings).map(([name, level]) => ({
        name,
        proficiencyLevel: level,
      }));

      await profileService.updateSkills(skillsArray);
      alert('Skill ratings saved to your profile successfully!');
      onSaveSuccess?.();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to save skill ratings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving} className="bg-indigo-600 text-white">
          {isSaving ? (
            <span className="flex items-center">
              <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...
            </span>
          ) : (
            <span className="flex items-center">
              <Save className="w-4 h-4 mr-2" /> Save Skill Ratings
            </span>
          )}
        </Button>
      </div>

      {CATEGORIES.map(category => (
        <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">{category}</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {(SKILL_DATA as any)[category].map((skill: string) => (
              <div key={skill} className="flex flex-col space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-gray-700">{skill}</span>
                  <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">
                    Level {ratings[skill] || 1}
                  </span>
                </div>
                <input 
                  type="range" 
                  min="1" 
                  max="5" 
                  value={ratings[skill] || 1}
                  onChange={(e) => handleRating(skill, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Novice</span>
                  <span>Expert</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
