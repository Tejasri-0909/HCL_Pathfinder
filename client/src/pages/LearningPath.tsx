import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { PathTimeline } from '@/components/learning-path/PathTimeline';
import { PathNodeProps } from '@/components/learning-path/PathNode';
import { Button } from '@/components/common/Button';
import { pathService } from '@/services/path.service';
import { RefreshCw, Loader2, Compass, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LearningPath() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [pathData, setPathData] = useState<any>(null);

  const loadLearningPath = async () => {
    try {
      setIsLoading(true);
      const res = await pathService.getLearningPaths();
      const paths = res?.data || res || [];
      if (Array.isArray(paths) && paths.length > 0) {
        setPathData(paths[0]); // Active path
      } else if (paths && typeof paths === 'object' && paths._id) {
        setPathData(paths);
      } else {
        setPathData(null);
      }
    } catch (err) {
      console.error('Error loading learning path:', err);
      setPathData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLearningPath();
  }, []);

  const handleGeneratePath = async () => {
    try {
      setIsGenerating(true);
      const res = await pathService.generatePath();
      const generated = res?.data || res;
      setPathData(generated);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to generate learning path. Please ensure you have set an active career goal.');
      navigate('/onboarding');
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <PageLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </div>
      </PageLayout>
    );
  }

  const nodes: PathNodeProps[] = (pathData?.nodes || []).map((node: any, idx: number) => {
    let status: 'completed' | 'current' | 'locked' = 'locked';
    if (node.status === 'completed') status = 'completed';
    else if (node.status === 'available' || node.status === 'in-progress') status = 'current';

    return {
      id: node._id?.toString() || node.referenceId?.toString() || `node-${idx}`,
      type: (node.type as any) || 'course',
      title: node.title || 'Learning Node',
      status,
      estimatedHours: node.estimatedHours || 10,
      description: node.reason || 'Recommended step to reach your target role.',
    };
  });

  const completionPercentage = pathData?.completionPercentage ?? 0;
  const totalHours = pathData?.estimatedTotalHours ?? 0;

  return (
    <PageLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Learning Path</h1>
          <p className="text-gray-500">A personalized step-by-step roadmap to achieve your career goals.</p>
        </div>

        {!pathData || nodes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center max-w-2xl mx-auto">
            <Compass className="w-14 h-14 text-indigo-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Personalized Learning Path Found</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              You don't have an active learning path generated for your account yet. Set your target career goal and skills to generate a tailored DAG roadmap.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                onClick={handleGeneratePath}
                disabled={isGenerating}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3"
              >
                {isGenerating ? (
                  <span className="flex items-center">
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating...
                  </span>
                ) : (
                  <span className="flex items-center">
                    <PlusCircle className="w-4 h-4 mr-2" /> Generate Learning Path
                  </span>
                )}
              </Button>
              <Button variant="outline" onClick={() => navigate('/onboarding')}>
                Set Career Goal
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-gray-100 gap-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{pathData.title}</h2>
                <p className="text-gray-500 mt-1">Total estimated time: {totalHours} hrs</p>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  variant="outline"
                  className="text-gray-600"
                  onClick={handleGeneratePath}
                  disabled={isGenerating}
                >
                  <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
                </Button>
              </div>
            </div>

            <div className="mb-8 bg-indigo-50 p-4 rounded-lg border border-indigo-100 flex items-center justify-between">
              <div className="flex-1 mr-6">
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-indigo-900">Path Completion Progress</span>
                  <span className="text-indigo-700">{completionPercentage}%</span>
                </div>
                <div className="w-full bg-indigo-200/50 rounded-full h-2.5">
                  <div
                    className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            </div>

            <PathTimeline nodes={nodes} />
          </div>
        )}
      </div>
    </PageLayout>
  );
}
