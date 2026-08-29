import React from 'react';
import { BookOpen, Star, Clock } from 'lucide-react';

export default function CourseDetail() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Skeleton / Placeholder for CourseDetail since PageLayout usually wraps this but the prompt asks for PageLayout */}
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-4">
          <span className="text-indigo-600 font-medium">Frontend</span>
          <span>•</span>
          <span>React</span>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900">Advanced React Patterns</h1>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-8">
          <span className="font-semibold text-gray-900">Provider: Frontend Masters</span>
          <span className="flex items-center bg-amber-50 text-amber-700 px-2 py-1 rounded-md font-bold text-xs"><Star className="w-3 h-3 mr-1 fill-current"/> 4.9 (2.1k ratings)</span>
          <span className="bg-indigo-50 text-indigo-700 px-2 py-1 rounded-md font-bold text-xs">Advanced</span>
          <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> 12 hours</span>
        </div>
        
        <div className="prose max-w-none text-gray-600">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Description</h3>
          <p>Master advanced React design patterns to create highly reusable and scalable components. Learn how to build complex applications using modern React features like Context, compound components, and render props.</p>
        </div>
        
        <div className="flex gap-4 pt-6 border-t border-gray-100">
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">Add to Path</button>
          <button className="bg-white border border-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">Mark as Completed</button>
        </div>
      </div>
    </div>
  );
}
