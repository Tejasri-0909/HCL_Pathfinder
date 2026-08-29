import React, { useState, useEffect } from 'react';
import { PathTimeline } from './PathTimeline';
import { PathNodeProps } from './PathNode';
import { Button } from '@/components/common/Button';
import { RefreshCw, Play, Loader2, Compass } from 'lucide-react';
import { pathService } from '@/services/path.service';
import { useNavigate } from 'react-router-dom';

export const RoadmapView: React.FC = () => {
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
      console.error('Error loading learning path in RoadmapView:', err);
      setPathData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadLearningPath();
  }, []);

  const handleRegenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await pathService.generatePath();
      const generated = res?.data || res;
      setPathData(generated);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to generate learning path. Please set an active career goal.');
      navigate('/onboarding');
    } finally {
      setIsGenerating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!pathData || !pathData.nodes || pathData.nodes.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center max-w-xl mx-auto">
        <Compass className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Learning Path</h3>
        <p className="text-gray-500 mb-6 text-sm">
          Set your career goal and technical skills to generate a personalized step-by-step roadmap.
        </p>
        <Button onClick={handleRegenerate} disabled={isGenerating} className="bg-indigo-600 text-white">
          {isGenerating ? 'Generating Path...' : 'Generate Personalized Path'}
        </Button>
      </div>
    );
  }

  const nodes: PathNodeProps[] = pathData.nodes.map((node: any, idx: number) => {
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

  const completionPercentage = pathData.completionPercentage ?? 0;
  const totalHours = pathData.estimatedTotalHours ?? 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-gray-100 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{pathData.title}</h2>
          <p className="text-gray-500 mt-1">Total estimated duration: {totalHours} hrs</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" onClick={handleRegenerate} disabled={isGenerating} className="text-gray-600">
            <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
          </Button>
          <Button onClick={() => navigate('/courses')} className="bg-indigo-600 hover:bg-indigo-700 text-white">
            <Play className="w-4 h-4 mr-2 fill-current" /> Resume Learning
          </Button>
        </div>
      </div>

      <div className="mb-8 bg-indigo-50 p-4 rounded-lg border border-indigo-100 flex items-center justify-between">
        <div className="flex-1 mr-6">
          <div className="flex justify-between text-sm font-medium mb-2">
            <span className="text-indigo-900">Overall Path Completion</span>
            <span className="text-indigo-700">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-indigo-200/50 rounded-full h-2.5">
            <div className="bg-indigo-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${completionPercentage}%` }}></div>
          </div>
        </div>
      </div>

      <PathTimeline nodes={nodes} />
    </div>
  );
};
