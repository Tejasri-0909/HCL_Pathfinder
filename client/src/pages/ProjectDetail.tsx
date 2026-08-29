import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { Button } from '@/components/common/Button';
import { projectService } from '@/services/project.service';
import { progressService } from '@/services/progress.service';
import { Code, Clock, CheckCircle2, ArrowLeft, Loader2, Award, PlayCircle } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [project, setProject] = useState<any>(null);
  const [userProgress, setUserProgress] = useState<any>(null);

  const fetchProjectData = async () => {
    if (!id) return;
    try {
      setIsLoading(true);
      const res = await projectService.getProjectById(id);
      const data = res?.data || res;
      setProject(data);
      setUserProgress(data?.userProgress || null);
    } catch (err) {
      console.error('Error loading project details:', err);
      setProject(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjectData();
  }, [id]);

  const handleStart = async () => {
    if (!id) return;
    try {
      setIsUpdating(true);
      const res = await projectService.startProject(id);
      const payload = res?.data || res;
      setUserProgress(payload.progress);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to start project');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleComplete = async () => {
    if (!id) return;
    try {
      setIsUpdating(true);
      if (userProgress?.id || userProgress?._id) {
        const progId = userProgress.id || userProgress._id;
        await progressService.updateProgress(progId, {
          status: 'completed',
          completionPercentage: 100,
          timeSpentHours: project?.estimatedHours || 15,
        });
      } else {
        await progressService.createProgress({
          projectId: id,
          targetId: id,
          targetType: 'project',
          type: 'project',
          status: 'completed',
          completionPercentage: 100,
          timeSpentHours: project?.estimatedHours || 15,
        });
      }

      await fetchProjectData();
      alert('Congratulations! Project marked as completed in MongoDB Atlas.');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to complete project');
    } finally {
      setIsUpdating(false);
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

  if (!project) {
    return (
      <PageLayout>
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100 p-8 max-w-lg mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <p className="text-gray-500 text-sm mb-6">The requested project could not be found in the catalog.</p>
          <Button onClick={() => navigate('/projects')} className="bg-indigo-600 text-white">
            Back to Projects
          </Button>
        </div>
      </PageLayout>
    );
  }

  const status = userProgress?.status || 'not-started';
  const isCompleted = status === 'completed';
  const isInProgress = status === 'in-progress';

  return (
    <PageLayout>
      <div className="space-y-8 max-w-5xl mx-auto">
        <button
          onClick={() => navigate('/projects')}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Project Catalog
        </button>

        {/* Header */}
        <div className="bg-white rounded-xl p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-indigo-50 rounded-xl text-indigo-600">
                <Code className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded">
                  {project.careerPaths?.[0] || 'Capstone Project'}
                </span>
                <h1 className="text-3xl font-bold text-gray-900 mt-1">{project.title}</h1>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {isCompleted ? (
                <div className="flex items-center px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-200">
                  <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-600" /> Completed
                </div>
              ) : isInProgress ? (
                <Button onClick={handleComplete} disabled={isUpdating} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5">
                  {isUpdating ? 'Updating...' : 'Mark Project Complete'}
                </Button>
              ) : (
                <Button onClick={handleStart} disabled={isUpdating} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 py-2.5">
                  {isUpdating ? 'Starting...' : 'Start Project Workspace'}
                </Button>
              )}
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed text-base">{project.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100 text-sm">
            <div>
              <span className="text-xs text-gray-400 block mb-1">DIFFICULTY</span>
              <span className="font-semibold text-gray-900 capitalize">{project.difficultyLevel || 'Intermediate'}</span>
            </div>
            <div>
              <span className="text-xs text-gray-400 block mb-1">ESTIMATED DURATION</span>
              <span className="font-semibold text-gray-900">{project.estimatedHours || 15} Hours</span>
            </div>
            <div>
              <span className="text-xs text-gray-400 block mb-1">DELIVERABLES</span>
              <span className="font-semibold text-gray-900">{project.deliverables?.length || 4} Required</span>
            </div>
            <div>
              <span className="text-xs text-gray-400 block mb-1">STATUS</span>
              <span className="font-semibold text-indigo-600 capitalize">{status.replace('-', ' ')}</span>
            </div>
          </div>
        </div>

        {/* Requirements & Deliverables */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-gray-900 flex items-center">
                <CheckCircle2 className="w-5 h-5 mr-2 text-indigo-600" /> Project Deliverables
              </h2>
              <div className="space-y-3">
                {(project.deliverables || ['System Architecture Documentation', 'Core Feature Implementation', 'Unit & Integration Tests', 'Final Demo Build']).map((del: string, idx: number) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-50/70 border border-gray-100">
                    <span className="w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="text-sm font-medium text-gray-800">{del}</span>
                  </div>
                ))}
              </div>
            </div>

            {project.rubric && (
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-3">
                <h2 className="text-lg font-bold text-gray-900 flex items-center">
                  <Award className="w-5 h-5 mr-2 text-amber-500" /> Evaluation Rubric
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{project.rubric}</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="font-bold text-gray-900">Skills Practiced</h3>
              <div className="flex flex-wrap gap-2">
                {(project.skillsPracticed || []).map((skill: any, idx: number) => (
                  <span key={idx} className="bg-indigo-50 text-indigo-700 text-xs px-3 py-1.5 rounded-lg font-semibold">
                    {skill.name || skill}
                  </span>
                ))}
                {(!project.skillsPracticed || project.skillsPracticed.length === 0) && (
                  <span className="text-xs text-gray-400">General Engineering Practices</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
