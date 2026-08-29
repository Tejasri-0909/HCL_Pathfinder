import React from 'react';
import { BookOpen, Trophy, Star, CheckCircle, Clock } from 'lucide-react';

export interface ActivityItem {
  id: string;
  type: 'course_start' | 'course_complete' | 'milestone' | 'achievement';
  title: string;
  time: string;
  description?: string;
}

interface ActivityFeedProps {
  activities?: ActivityItem[];
}

export const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities = [] }) => {
  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'course_complete': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'course_start': return <BookOpen className="w-5 h-5 text-blue-500" />;
      case 'milestone': return <Trophy className="w-5 h-5 text-amber-500" />;
      case 'achievement': return <Star className="w-5 h-5 text-indigo-500" />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
      </div>

      {activities.length === 0 ? (
        <div className="text-center py-12 px-4">
          <Clock className="w-10 h-10 text-gray-300 mx-auto mb-3" />
          <h4 className="text-sm font-medium text-gray-900 mb-1">No learning activity yet</h4>
          <p className="text-xs text-gray-500">Start a course or complete a module to see your progress here.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {activities.map((activity, index) => (
            <div key={activity.id} className="flex relative">
              {index !== activities.length - 1 && (
                <div className="absolute top-8 left-4 bottom-[-24px] w-px bg-gray-200"></div>
              )}
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center border border-gray-100 z-10">
                {getIcon(activity.type)}
              </div>
              <div className="ml-4 flex-1">
                <h4 className="text-sm font-medium text-gray-900">{activity.title}</h4>
                <p className="text-xs text-gray-500 mt-0.5">{activity.time}</p>
                {activity.description && (
                  <p className="text-xs text-gray-600 mt-2 bg-gray-50 p-2.5 rounded-lg">
                    {activity.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
