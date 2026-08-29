export interface Course {
  id: string;
  title: string;
  description: string;
  provider: string;
  url: string;
  thumbnailUrl?: string;
  duration: number;
  level: 'beginner' | 'intermediate' | 'advanced';
  skills: string[];
  tags: string[];
}
