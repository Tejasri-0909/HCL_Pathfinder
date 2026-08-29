import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { ChevronRight, ChevronLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';
import { profileService } from '@/services/profile.service';
import { goalService } from '@/services/goal.service';
import { pathService } from '@/services/path.service';
import { recommendationService } from '@/services/recommendation.service';

type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';
type LearningStyle = 'Visual' | 'Auditory' | 'Reading' | 'Kinesthetic';

interface OnboardingData {
  experienceLevel: ExperienceLevel | null;
  interests: string[];
  careerGoal: string | null;
  learningStyle: LearningStyle | null;
  hoursPerWeek: number;
}

const CAREER_GOALS = [
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'Data Scientist',
  'DevOps Engineer',
  'Product Manager'
];

const INTERESTS = [
  'React', 'Node.js', 'Python', 'Machine Learning', 'Cloud Architecture', 
  'UI/UX Design', 'System Design', 'Cybersecurity', 'Mobile App Dev'
];

export const OnboardingWizard: React.FC = () => {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [data, setData] = useState<OnboardingData>({
    experienceLevel: null,
    interests: [],
    careerGoal: null,
    learningStyle: null,
    hoursPerWeek: 10,
  });

  const updateData = (updates: Partial<OnboardingData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 6));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      if (data.careerGoal) {
        // 1. Update Learner Profile in MongoDB
        await profileService.updateProfile({
          targetRole: data.careerGoal,
          currentRole: data.experienceLevel || 'Beginner',
          interests: data.interests,
          availableHoursPerWeek: data.hoursPerWeek,
          preferredLearningStyle: (data.learningStyle?.toLowerCase() as any) || 'mixed',
        });

        // 2. Create Active Goal in MongoDB
        await goalService.createGoal({
          title: `Master ${data.careerGoal}`,
          careerPath: data.careerGoal,
          targetRole: data.careerGoal,
          priority: 'high',
          status: 'active',
          requiredSkills: [],
        });

        // 3. Generate Personalized Learning Path in MongoDB
        try {
          await pathService.generatePath();
        } catch (e) {
          console.warn('Learning path generation note:', e);
        }

        // 4. Generate AI Recommendations in MongoDB
        try {
          await recommendationService.generateRecommendations();
        } catch (e) {
          console.warn('Recommendation generation note:', e);
        }
      }

      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      console.error('Failed to complete onboarding:', error);
      alert(error.response?.data?.message || 'Failed to save onboarding selections.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">What's your experience level?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                <button
                  key={level}
                  onClick={() => updateData({ experienceLevel: level as ExperienceLevel })}
                  className={cn(
                    "p-6 rounded-xl border-2 text-left transition-all",
                    data.experienceLevel === level
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-200 hover:bg-gray-50"
                  )}
                >
                  <h3 className="font-semibold text-gray-900">{level}</h3>
                  <p className="text-sm text-gray-500 mt-2">
                    {level === 'Beginner' && 'I am just starting out in this field.'}
                    {level === 'Intermediate' && 'I have some experience and know the basics.'}
                    {level === 'Advanced' && 'I am experienced and looking to master advanced topics.'}
                  </p>
                </button>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">What are you interested in?</h2>
            <p className="text-gray-500">Select all that apply.</p>
            <div className="flex flex-wrap gap-3">
              {INTERESTS.map((interest) => (
                <button
                  key={interest}
                  onClick={() => {
                    const newInterests = data.interests.includes(interest)
                      ? data.interests.filter((i) => i !== interest)
                      : [...data.interests, interest];
                    updateData({ interests: newInterests });
                  }}
                  className={cn(
                    "px-4 py-2 rounded-full border text-sm font-medium transition-all",
                    data.interests.includes(interest)
                      ? "bg-indigo-600 border-indigo-600 text-white"
                      : "bg-white border-gray-200 text-gray-700 hover:border-indigo-300"
                  )}
                >
                  {interest}
                </button>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">What's your career goal?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CAREER_GOALS.map((goal) => (
                <button
                  key={goal}
                  onClick={() => updateData({ careerGoal: goal })}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left transition-all",
                    data.careerGoal === goal
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-200"
                  )}
                >
                  <span className="font-medium text-gray-900">{goal}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">How do you prefer to learn?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {['Visual', 'Auditory', 'Reading', 'Kinesthetic'].map((style) => (
                <button
                  key={style}
                  onClick={() => updateData({ learningStyle: style as LearningStyle })}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left transition-all",
                    data.learningStyle === style
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-200"
                  )}
                >
                  <span className="font-medium text-gray-900">{style}</span>
                </button>
              ))}
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">How much time can you dedicate?</h2>
            <p className="text-gray-500">Hours per week: {data.hoursPerWeek}</p>
            <input
              type="range"
              min="1"
              max="40"
              value={data.hoursPerWeek}
              onChange={(e) => updateData({ hoursPerWeek: parseInt(e.target.value, 10) })}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-400">
              <span>1 hr</span>
              <span>40+ hrs</span>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500 mb-4" />
              <h2 className="text-2xl font-bold text-gray-900">You're all set!</h2>
              <p className="text-gray-500 mt-2">Here's a summary of your profile selections.</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl space-y-4">
              <div>
                <span className="text-sm text-gray-500">Experience Level</span>
                <p className="font-medium">{data.experienceLevel}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Career Goal</span>
                <p className="font-medium">{data.careerGoal}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Interests</span>
                <p className="font-medium">{data.interests.join(', ')}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Time Commitment</span>
                <p className="font-medium">{data.hoursPerWeek} hours/week</p>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const isNextDisabled = () => {
    switch (step) {
      case 1: return !data.experienceLevel;
      case 2: return data.interests.length === 0;
      case 3: return !data.careerGoal;
      case 4: return !data.learningStyle;
      default: return false;
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-sm border border-gray-100">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between mb-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-2 w-full mx-1 rounded-full",
                i + 1 <= step ? "bg-indigo-600" : "bg-gray-200"
              )}
            />
          ))}
        </div>
        <p className="text-sm text-gray-500 text-center">Step {step} of 6</p>
      </div>

      {/* Content */}
      <div className="min-h-[300px]">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={step === 1 || isSubmitting}
          className={step === 1 ? 'invisible' : ''}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        {step < 6 ? (
          <Button
            onClick={nextStep}
            disabled={isNextDisabled()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white"
          >
            Next
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button
            onClick={handleComplete}
            disabled={isSubmitting}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {isSubmitting ? (
              <span className="flex items-center">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Creating Profile & Path...
              </span>
            ) : (
              'Save & Generate Learning Path'
            )}
          </Button>
        )}
      </div>
    </div>
  );
};
