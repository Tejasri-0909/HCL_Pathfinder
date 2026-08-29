import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { StatsCards } from '@/components/dashboard/StatsCards';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { ActivityFeed, ActivityItem } from '@/components/dashboard/ActivityFeed';
import { RecommendationCard } from '@/components/recommendations/RecommendationCard';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { progressService } from '@/services/progress.service';
import { recommendationService } from '@/services/recommendation.service';
import api from '@/services/api';
import { Loader2, Compass, Sparkles, ArrowRight, Target, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [nextAction, setNextAction] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchDashboardData = async () => {
      try {
        const [dashRes, nextRes, recRes] = await Promise.allSettled([
          progressService.getDashboardStats(),
          api.get('/next-action').then((res) => res.data),
          recommendationService.getRecommendations(),
        ]);

        if (isMounted) {
          if (dashRes.status === 'fulfilled') {
            setDashboardData(dashRes.value?.data || dashRes.value);
          }
          if (nextRes.status === 'fulfilled') {
            setNextAction(nextRes.value?.data || nextRes.value);
          }
          if (recRes.status === 'fulfilled') {
            const rawRecs = recRes.value?.data || recRes.value || [];
            setRecommendations(Array.isArray(rawRecs) ? rawRecs : []);
          }
        }
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchDashboardData();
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

  const displayName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.email || 'Learner';
  const targetRole = dashboardData?.targetRole;
  const recentActivity: ActivityItem[] = dashboardData?.recentActivity || [];

  return (
    <PageLayout>
      <div className="space-y-8">
        {/* Welcome Banner */}
        <div className="bg-indigo-600 rounded-2xl p-8 text-white flex justify-between items-center shadow-md">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, {displayName}! 👋</h1>
            <p className="text-indigo-100 text-lg">
              {targetRole
                ? `You're on track toward your target role as a ${targetRole}.`
                : 'Start your personalized learning path by setting your career goal.'}
            </p>
          </div>
          <div className="hidden md:block">
            {targetRole ? (
              <Button
                onClick={() => navigate('/learning-path')}
                className="bg-white text-indigo-600 hover:bg-gray-50 px-6 py-3 font-semibold shadow-sm"
              >
                View Learning Path
              </Button>
            ) : (
              <Button
                onClick={() => navigate('/onboarding')}
                className="bg-white text-indigo-600 hover:bg-gray-50 px-6 py-3 font-semibold shadow-sm"
              >
                Set Up Career Goal
              </Button>
            )}
          </div>
        </div>

        {/* Next Recommended Action Banner */}
        {nextAction && (
          <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-6 shadow-sm border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <span className="bg-indigo-500/20 text-indigo-300 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-indigo-500/30">
                  NEXT RECOMMENDED ACTION
                </span>
                {nextAction.priority && (
                  <span className="bg-amber-500/20 text-amber-300 text-xs font-bold px-2.5 py-0.5 rounded">
                    {nextAction.priority} PRIORITY
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-white">{nextAction.title}</h3>
              <p className="text-slate-300 text-sm">{nextAction.reason}</p>
            </div>

            <Button
              onClick={() => {
                if (nextAction.type === 'project' && nextAction.itemId !== 'catalog') {
                  navigate(`/projects/${nextAction.itemId}`);
                } else if (nextAction.type === 'onboarding') {
                  navigate('/onboarding');
                } else {
                  navigate('/courses');
                }
              }}
              className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold px-6 py-3 shrink-0 flex items-center"
            >
              Take Action Now <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* Stats Cards */}
        <StatsCards stats={dashboardData} />

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ProgressChart />
          </div>
          <div>
            <ActivityFeed activities={recentActivity} />
          </div>
        </div>

        {/* Personalized Recommendations */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-indigo-600" />
              <h2 className="text-2xl font-bold text-gray-900">Personalized Recommendations</h2>
            </div>
            {recommendations.length > 0 && (
              <Button variant="outline" className="text-sm" onClick={() => navigate('/recommendations')}>
                View All
              </Button>
            )}
          </div>

          {recommendations.length === 0 ? (
            <div className="bg-white rounded-xl p-8 border border-gray-100 text-center">
              <Compass className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-900 mb-1">No Recommendations Generated Yet</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
                Complete your profile and career goals to let our AI engine generate tailored courses and projects.
              </p>
              <Button onClick={() => navigate('/onboarding')} className="bg-indigo-600 text-white hover:bg-indigo-700">
                Complete Learner Profile
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendations.slice(0, 3).map((rec: any) => (
                <RecommendationCard
                  key={rec._id || rec.id}
                  title={rec.title || rec.reason || 'Recommended Module'}
                  type={rec.type || 'course'}
                  provider={rec.provider || 'PathFinder AI'}
                  category={rec.category}
                  difficulty={rec.difficulty}
                  estimatedHours={rec.estimatedHours}
                  tags={rec.tags}
                  matchScore={Math.round((rec.score || 0.85) * 100)}
                  reason={rec.reason}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
