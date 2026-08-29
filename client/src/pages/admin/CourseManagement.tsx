import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { Button } from '@/components/common/Button';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';
import { Input } from '@/components/common/Input';

export default function CourseManagement() {
  return (
    <PageLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Course Management</h1>
            <p className="text-gray-500">Add, edit, or remove courses from the catalog.</p>
          </div>
          <Button className="bg-indigo-600 text-white">
            <Plus className="w-4 h-4 mr-2" /> Add Course
          </Button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input placeholder="Search courses..." className="w-full pl-10" />
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Provider</th>
                  <th className="px-6 py-4">Difficulty</th>
                  <th className="px-6 py-4">Skills</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {[1, 2, 3].map((i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-medium text-gray-900">Advanced React Patterns</td>
                    <td className="px-6 py-4 text-gray-500">Frontend Masters</td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-md">Intermediate</span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">React, Hooks</td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <button className="p-1.5 text-gray-400 hover:text-indigo-600"><Edit2 className="w-4 h-4" /></button>
                      <button className="p-1.5 text-gray-400 hover:text-rose-600"><Trash2 className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
