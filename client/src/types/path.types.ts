export interface PathNode {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'project' | 'assessment';
  status: 'locked' | 'available' | 'in-progress' | 'completed';
  courseId?: string;
  dependencies: string[];
}

export interface LearningPath {
  id: string;
  userId: string;
  title: string;
  description: string;
  nodes: PathNode[];
  progress: number;
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
}
