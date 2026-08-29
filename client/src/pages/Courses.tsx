import React, { useState } from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { CourseList } from '@/components/courses/CourseList';
import { Input } from '@/components/common/Input';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function Courses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All Categories');
  const [difficulty, setDifficulty] = useState('Any Difficulty');

  return (
    <PageLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Explore Courses</h1>
            <p className="text-gray-500">Discover top-rated content from our MongoDB Atlas catalog.</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses by skill or title..."
              className="w-full pl-10 bg-gray-50 border-gray-200"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>All Categories</option>
              <option>Data Science</option>
              <option>AI / Machine Learning</option>
              <option>Frontend Development</option>
              <option>Backend Development</option>
              <option>Web Development</option>
              <option>Cloud</option>
              <option>DevOps</option>
              <option>Cybersecurity</option>
              <option>Data Engineering</option>
            </select>

            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="border border-gray-200 rounded-lg px-4 py-2 bg-white text-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option>Any Difficulty</option>
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
              <option>Expert</option>
            </select>

            <button
              onClick={() => { setSearchQuery(''); setCategory('All Categories'); setDifficulty('Any Difficulty'); }}
              className="flex items-center px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Reset Filters
            </button>
          </div>
        </div>

        {/* Course Grid */}
        <CourseList searchQuery={searchQuery} category={category} difficulty={difficulty} />
      </div>
    </PageLayout>
  );
}
