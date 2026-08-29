import React, { useState, useEffect } from 'react';
import { CourseCard } from './CourseCard';
import { courseService } from '@/services/course.service';
import { Loader2, BookOpen } from 'lucide-react';

interface CourseListProps {
  searchQuery?: string;
  category?: string;
  difficulty?: string;
}

export const CourseList: React.FC<CourseListProps> = ({ searchQuery = '', category = '', difficulty = '' }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    let isMounted = true;
    const fetchCourses = async () => {
      try {
        setIsLoading(true);
        let res;

        if (searchQuery.trim()) {
          res = await courseService.searchCourses(searchQuery);
        } else {
          const params: any = {};
          if (category && category !== 'All Categories') params.category = category;
          if (difficulty && difficulty !== 'Any Difficulty') params.difficulty = difficulty.toLowerCase();
          res = await courseService.getCourses(params);
        }

        const payload = res?.data || res;
        const list = payload?.courses || (Array.isArray(payload) ? payload : []);

        if (isMounted) {
          setCourses(Array.isArray(list) ? list : []);
        }
      } catch (err) {
        console.error('Error fetching courses catalog:', err);
        if (isMounted) setCourses([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchCourses();
    return () => {
      isMounted = false;
    };
  }, [searchQuery, category, difficulty]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-xl border border-gray-100 p-8">
        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <h3 className="text-lg font-bold text-gray-900 mb-1">No Courses Found</h3>
        <p className="text-gray-500 text-sm">
          {searchQuery ? `No courses matched your search "${searchQuery}".` : 'No courses match the selected filters.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course._id || course.id}
          title={course.title}
          provider={course.provider || 'PathFinder AI'}
          difficulty={(course.difficultyLevel as any) || 'Intermediate'}
          rating={course.rating || 4.8}
          hours={course.estimatedHours || 20}
          tags={course.tags || [course.category || 'General']}
        />
      ))}
    </div>
  );
};
