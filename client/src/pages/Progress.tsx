import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { MilestoneTracker } from '@/components/assessments/MilestoneTracker';
import { progressService } from '@/services/progress.service';
import { Loader2, BookOpen, Clock } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';

export default function Progress() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [progressItems, setProgressItems] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchProgress = async () => {
      try {
        const res = await progressService.getProgress();
        const list = res?.data || res || [];
        if (isMounted) {
          setProgressItems(Array.isArray(list) ? list : []);
        }
      } catch (err) {
        console.error('Error loading progress:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchProgress();
    return () => {
      isMounted = false;
    };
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

  return (
    <PageLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Progress</h1>
          <p className="text-gray-500">Track your learning journey and celebrate your milestones.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ProgressChart />
          </div>
          <div>
            <MilestoneTracker />
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Course & Module Progress</h3>

          {progressItems.length === 0 ? (
            <div className="text-center py-10">
              <BookOpen className="w-10 h-10 text-gray-300 mx-auto mb-3" />
              <h4 className="text-sm font-semibold text-gray-900 mb-1">No Course Progress Recorded</h4>
              <p className="text-xs text-gray-500 max-w-sm mx-auto mb-6">
                As you complete modules and courses in your learning path, your progress percentage will update here dynamically.
              </p>
              <Button onClick={() => navigate('/courses')} className="bg-indigo-600 text-white text-sm">
                Explore Courses
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {progressItems.map((item: any) => {
                const title = item.courseId?.title || item.projectId?.title || 'Learning Module';
                const pct = item.completionPercentage ?? 0;
                return (
                  <div key={item._id || item.id}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="font-medium text-gray-700">{title}</span>
                      <span className="text-indigo-600 font-bold">{pct}%</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
