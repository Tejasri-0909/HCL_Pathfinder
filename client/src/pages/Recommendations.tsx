import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { RecommendationCard } from '@/components/recommendations/RecommendationCard';
import { Button } from '@/components/common/Button';
import { recommendationService } from '@/services/recommendation.service';
import { RefreshCw, Loader2, Compass } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Recommendations() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [recommendations, setRecommendations] = useState<any[]>([]);

  const loadRecommendations = async () => {
    try {
      setIsLoading(true);
      const res = await recommendationService.getRecommendations();
      const list = res?.data || res || [];
      setRecommendations(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error('Error loading recommendations:', err);
      setRecommendations([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const handleGenerate = async () => {
    try {
      setIsGenerating(true);
      const res = await recommendationService.generateRecommendations();
      const list = res?.data || res || [];
      setRecommendations(Array.isArray(list) ? list : []);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to generate recommendations. Please ensure you have set up a career goal.');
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

  return (
    <PageLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">AI Recommendations</h1>
            <p className="text-gray-500">Smart suggestions generated specifically for your skill gaps and career path.</p>
          </div>
          <Button variant="outline" onClick={handleGenerate} disabled={isGenerating} className="self-start sm:self-auto">
            {isGenerating ? (
              <span className="flex items-center">
                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Generating...
              </span>
            ) : (
              <span className="flex items-center">
                <RefreshCw className="w-4 h-4 mr-2" /> Recalculate Recommendations
              </span>
            )}
          </Button>
        </div>

        {recommendations.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center max-w-xl mx-auto">
            <Compass className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Recommendations Found</h3>
            <p className="text-gray-500 mb-6 text-sm">
              Complete your profile and set a career goal to allow the recommendation engine to analyze your skill gaps.
            </p>
            <div className="flex justify-center gap-3">
              <Button onClick={handleGenerate} disabled={isGenerating} className="bg-indigo-600 text-white">
                Generate Recommendations
              </Button>
              <Button variant="outline" onClick={() => navigate('/onboarding')}>
                Set Career Goal
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recommendations.map((rec: any) => (
              <RecommendationCard
                key={rec._id || rec.id}
                title={rec.title || rec.reason || 'Recommended Learning Resource'}
                type={rec.type || 'course'}
                provider={rec.provider || 'PathFinder AI'}
                category={rec.category}
                difficulty={rec.difficulty}
                estimatedHours={rec.estimatedHours}
                tags={rec.tags}
                matchScore={Math.round((rec.score || 0.85) * 100)}
                reason={rec.reason || 'Calculated based on your active target role and skill gaps.'}
              />
            ))}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
