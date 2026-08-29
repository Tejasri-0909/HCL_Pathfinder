import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/layout/PageLayout';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { Search, Loader2, Briefcase } from 'lucide-react';
import { Input } from '@/components/common/Input';
import { projectService } from '@/services/project.service';

export default function Projects() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [startingProjectId, setStartingProjectId] = useState<string | null>(null);
  const [projects, setProjects] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  const fetchProjects = async () => {
    try {
      setIsLoading(true);
      const params: any = {};
      if (search.trim()) params.search = search.trim();
      if (difficultyFilter !== 'All') params.difficulty = difficultyFilter;

      const res = await projectService.getProjects(params);
      const list = res?.data || res || [];
      setProjects(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error('Error fetching project catalog:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [search, difficultyFilter]);

  const handleStartProject = async (projectId: string) => {
    try {
      setStartingProjectId(projectId);
      await projectService.startProject(projectId);
      navigate(`/projects/${projectId}`);
    } catch (err: any) {
      console.error('Error starting project:', err);
      alert(err.response?.data?.message || 'Failed to start project');
    } finally {
      setStartingProjectId(null);
    }
  };

  return (
    <PageLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Hands-on Projects</h1>
            <p className="text-gray-500">Apply what you've learned with real-world capstone projects.</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects by skill or title..."
              className="w-full pl-10"
            />
          </div>
          <select
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2 bg-white text-gray-700 font-medium"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-100 p-8">
            <Briefcase className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Projects Found</h3>
            <p className="text-gray-500 text-sm">Try adjusting your search criteria or difficulty filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p) => {
              const id = p._id || p.id;
              const status = p.userProgress?.status || 'not-started';

              return (
                <ProjectCard
                  key={id}
                  id={id}
                  title={p.title}
                  difficulty={(p.difficultyLevel as any) || 'Intermediate'}
                  hours={p.estimatedHours || 15}
                  skills={p.careerPaths || p.tags || ['Engineering']}
                  tasksCount={p.deliverables?.length || 4}
                  status={status}
                  onStart={handleStartProject}
                  isStarting={startingProjectId === id}
                />
              );
            })}
          </div>
        )}
      </div>
    </PageLayout>
  );
}
