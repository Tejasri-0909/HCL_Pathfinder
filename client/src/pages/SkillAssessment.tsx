import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { SkillAssessmentGrid } from '@/components/skills/SkillAssessmentGrid';
import { SkillMatrix } from '@/components/skills/SkillMatrix';
import { Button } from '@/components/common/Button';
import { skillService } from '@/services/skill.service';
import { Save, Loader2, AlertTriangle, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function SkillAssessment() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [gapData, setGapData] = useState<any[]>([]);
  const [activeGoalId, setActiveGoalId] = useState<string | null>(null);

  const fetchGaps = async () => {
    try {
      setIsLoading(true);
      const res = await skillService.getSkillGapAnalysis();
      const payload = res?.data || res || {};
      setActiveGoalId(payload.activeGoalId || null);
      setGapData(Array.isArray(payload.gaps) ? payload.gaps : []);
    } catch (err) {
      console.error('Error loading skill gap analysis:', err);
      setGapData([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGaps();
  }, []);

  if (isLoading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </div>
      </PageLayout>
    );
  }

  const matrixSkills = gapData.map((g: any) => ({
    name: g.name || 'Skill',
    current: g.currentLevel || 0,
    target: g.targetLevel || 3,
  }));

  const criticalGap = gapData.find((g: any) => g.urgency === 'CRITICAL' || g.gap >= 2);

  return (
    <PageLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Skill Assessment</h1>
          <p className="text-gray-500">Evaluate your technical knowledge and analyze skill gaps for your active target role.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Self Assessment Grid</h2>
            </div>

            <SkillAssessmentGrid onSaveSuccess={fetchGaps} />
          </div>

          <div className="space-y-6">
            {!activeGoalId ? (
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm text-center">
                <Target className="w-10 h-10 text-indigo-600 mx-auto mb-3" />
                <h3 className="text-base font-bold text-gray-900 mb-1">No Active Goal Set</h3>
                <p className="text-xs text-gray-500 mb-4">Set a target career goal to see your personalized skill gap analysis.</p>
                <Button onClick={() => navigate('/onboarding')} className="bg-indigo-600 text-white text-xs">
                  Set Career Goal
                </Button>
              </div>
            ) : (
              <>
                <SkillMatrix skills={matrixSkills} />

                {criticalGap && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
                    <div className="flex items-center space-x-2 text-amber-900 font-bold mb-2">
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                      <h4>Critical Skill Gap Detected</h4>
                    </div>
                    <p className="text-sm text-amber-800 mb-4">
                      You have a significant gap in <strong>{criticalGap.name}</strong> required for your target role.
                    </p>
                    <Button
                      onClick={() => navigate('/recommendations')}
                      className="w-full bg-white text-amber-900 border border-amber-300 hover:bg-amber-100 text-xs"
                    >
                      View Recommended Courses
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
