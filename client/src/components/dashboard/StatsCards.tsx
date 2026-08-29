import React from 'react';
import { BookOpen, Clock, Flame, Target } from 'lucide-react';
import { cn } from '@/utils/cn';

interface StatsCardsProps {
  stats?: {
    coursesCompleted: number;
    hoursLearned: number;
    streak: number;
    overallProgress: number;
  };
}

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon: React.ReactNode;
  colorClass: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, trend, trendDirection, icon, colorClass }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
        {trend && (
          <p className={cn(
            "text-xs mt-2 font-medium flex items-center",
            trendDirection === 'up' ? "text-emerald-600" : 
            trendDirection === 'down' ? "text-rose-600" : "text-gray-500"
          )}>
            {trendDirection === 'up' ? '↑ ' : trendDirection === 'down' ? '↓ ' : ''}
            {trend}
          </p>
        )}
      </div>
      <div className={cn("p-3 rounded-lg", colorClass)}>
        {icon}
      </div>
    </div>
  );
};

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const completed = stats?.coursesCompleted ?? 0;
  const hours = stats?.hoursLearned ?? 0;
  const streak = stats?.streak ?? 0;
  const progress = stats?.overallProgress ?? 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Courses Completed"
        value={completed}
        trend={completed > 0 ? `${completed} completed` : 'No courses completed yet'}
        trendDirection={completed > 0 ? 'up' : 'neutral'}
        icon={<BookOpen className="w-6 h-6 text-indigo-600" />}
        colorClass="bg-indigo-50"
      />
      <StatCard
        title="Hours Learned"
        value={hours}
        trend={hours > 0 ? `${hours} total hrs` : 'Start learning today'}
        trendDirection={hours > 0 ? 'up' : 'neutral'}
        icon={<Clock className="w-6 h-6 text-blue-600" />}
        colorClass="bg-blue-50"
      />
      <StatCard
        title="Current Streak"
        value={`${streak} Days`}
        trend={streak > 0 ? 'Keep it up!' : 'Start your streak'}
        trendDirection={streak > 0 ? 'up' : 'neutral'}
        icon={<Flame className="w-6 h-6 text-amber-500" />}
        colorClass="bg-amber-50"
      />
      <StatCard
        title="Overall Progress"
        value={`${progress}%`}
        trend={progress > 0 ? `${progress}% path complete` : '0% path complete'}
        trendDirection={progress > 0 ? 'up' : 'neutral'}
        icon={<Target className="w-6 h-6 text-emerald-600" />}
        colorClass="bg-emerald-50"
      />
    </div>
  );
};
