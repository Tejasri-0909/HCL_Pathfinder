import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { GoalCard } from '@/components/goals/GoalCard';
import { GoalSelector } from '@/components/goals/GoalSelector';
import { Button } from '@/components/common/Button';
import { goalService } from '@/services/goal.service';
import { Plus, X, Loader2, Target } from 'lucide-react';

export default function Goals() {
  const [showModal, setShowModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [goals, setGoals] = useState<any[]>([]);
  const [selectedRole, setSelectedRole] = useState<string>('');
  const [isSaving, setIsSaving] = useState(false);

  const fetchGoals = async () => {
    try {
      setIsLoading(true);
      const res = await goalService.getGoals();
      const list = res?.data || res || [];
      setGoals(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error('Error fetching goals:', err);
      setGoals([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleSaveGoal = async () => {
    if (!selectedRole) {
      alert('Please select a target career path');
      return;
    }
    try {
      setIsSaving(true);
      await goalService.createGoal({
        title: `Master ${selectedRole}`,
        careerPath: selectedRole,
        targetRole: selectedRole,
        priority: 'high',
        status: 'active',
        requiredSkills: [],
      });
      await fetchGoals();
      setShowModal(false);
      setSelectedRole('');
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to create goal');
    } finally {
      setIsSaving(false);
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Career Goals</h1>
            <p className="text-gray-500">Manage your learning objectives and track goal achievements.</p>
          </div>
          <Button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add New Goal
          </Button>
        </div>

        {goals.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center max-w-xl mx-auto">
            <Target className="w-12 h-12 text-indigo-600 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Active Goals</h3>
            <p className="text-gray-500 mb-6 text-sm">
              Define your primary target role to generate a personalized skill-gap assessment and learning path.
            </p>
            <Button onClick={() => setShowModal(true)} className="bg-indigo-600 text-white">
              Create Your First Goal
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {goals.map((g: any) => (
              <GoalCard
                key={g._id || g.id}
                title={g.title || `Master ${g.targetRole}`}
                role={g.targetRole || g.careerPath || 'Career Path'}
                progress={g.progressPercentage || 0}
                targetDate={g.targetDate ? new Date(g.targetDate).toLocaleDateString() : 'Active'}
                status={g.status || 'active'}
                priority={g.priority || 'high'}
              />
            ))}
          </div>
        )}
      </div>

      {/* Add Goal Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-xl">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-900">Create New Career Goal</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Select a Career Path</h3>
              <GoalSelector onSelectRole={(role) => setSelectedRole(role)} selectedRole={selectedRole} />

              <div className="mt-8 flex justify-end space-x-3">
                <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button onClick={handleSaveGoal} disabled={isSaving} className="bg-indigo-600 text-white">
                  {isSaving ? 'Saving...' : 'Save Goal'}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
