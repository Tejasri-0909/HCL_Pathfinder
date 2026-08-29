import React, { useState, useEffect } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { ProfileEditor } from '@/components/profile/ProfileEditor';
import { SkillsDisplay } from '@/components/profile/SkillsDisplay';
import { Button } from '@/components/common/Button';
import { User, Mail, Calendar, Edit2, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { profileService } from '@/services/profile.service';
import { cn } from '@/utils/cn';

export default function Profile() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'skills' | 'settings'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [profileData, setProfileData] = useState<any>(null);

  const fetchProfile = async () => {
    try {
      setIsLoading(true);
      const res = await profileService.getProfile();
      setProfileData(res?.data || res);
    } catch (err) {
      console.error('Error fetching learner profile:', err);
      setProfileData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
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

  const fullName = `${user?.firstName || ''} ${user?.lastName || ''}`.trim() || user?.email || 'Learner';
  const targetRole = profileData?.targetRole || user?.role || 'Learner';
  const currentRole = profileData?.currentRole || 'Not specified';
  const bio = profileData?.bio || 'No biography added yet.';

  return (
    <PageLayout>
      <div className="space-y-6">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
          <div className="px-8 pb-8 relative">
            <div className="flex justify-between items-end -mt-12 mb-6">
              <div className="flex items-end space-x-5">
                <div className="w-24 h-24 bg-white rounded-full p-1 shadow-md">
                  <div className="w-full h-full bg-indigo-100 rounded-full flex items-center justify-center border border-indigo-200 text-indigo-700 text-2xl font-bold">
                    {user?.firstName?.[0]?.toUpperCase() || <User className="w-12 h-12 text-indigo-400" />}
                  </div>
                </div>
                <div className="pb-2">
                  <h1 className="text-2xl font-bold text-gray-900">{fullName}</h1>
                  <p className="text-indigo-600 font-medium">{targetRole}</p>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
                className="mb-2"
              >
                <Edit2 className="w-4 h-4 mr-2" />
                {isEditing ? 'Cancel Edit' : 'Edit Profile'}
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 text-sm text-gray-600">
              <span className="flex items-center"><Mail className="w-4 h-4 mr-2 text-gray-400" /> {user?.email}</span>
              <span className="flex items-center"><Calendar className="w-4 h-4 mr-2 text-gray-400" /> Member</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-b border-gray-200 px-8 flex space-x-8 rounded-t-xl">
          {['overview', 'skills', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={cn(
                "py-4 text-sm font-medium border-b-2 transition-colors capitalize",
                activeTab === tab 
                  ? "border-indigo-600 text-indigo-600" 
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="bg-white p-8 rounded-b-xl shadow-sm border border-gray-100 border-t-0">
          {activeTab === 'overview' && (
            isEditing ? (
              <ProfileEditor
                initialData={{
                  firstName: user?.firstName || '',
                  lastName: user?.lastName || '',
                  bio: profileData?.bio || '',
                  currentRole: profileData?.currentRole || '',
                  targetRole: profileData?.targetRole || '',
                }}
                onCancel={() => setIsEditing(false)}
                onSave={async (updatedData) => {
                  try {
                    await profileService.updateProfile(updatedData);
                    await fetchProfile();
                    setIsEditing(false);
                  } catch (err: any) {
                    alert(err.response?.data?.message || 'Failed to update profile.');
                  }
                }}
              />
            ) : (
              <div className="space-y-8 max-w-3xl">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About Me</h3>
                  <p className="text-gray-600 leading-relaxed">{bio}</p>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Current Role</h4>
                    <p className="text-gray-600">{currentRole}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Target Role</h4>
                    <p className="text-gray-600">{targetRole}</p>
                  </div>
                </div>
              </div>
            )
          )}

          {activeTab === 'skills' && (
            <div className="max-w-4xl">
              <SkillsDisplay skills={profileData?.currentSkills || []} />
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="text-gray-600 max-w-md space-y-4">
              <h3 className="text-lg font-bold text-gray-900">Account Preferences</h3>
              <p className="text-sm">Manage your profile, login details, and AI recommendation preferences.</p>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
