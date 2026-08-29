// ============================================
// Shared Constants — Career Paths
// ============================================

export const CAREER_PATHS = [
  {
    id: 'data-science',
    name: 'Data Science',
    description: 'Analyze and interpret complex data to help organizations make data-driven decisions',
    targetRoles: ['Data Scientist', 'Data Analyst', 'Business Intelligence Analyst', 'ML Research Scientist'],
    estimatedMonths: 12,
  },
  {
    id: 'ai-ml',
    name: 'AI / Machine Learning',
    description: 'Build intelligent systems that learn from data and make predictions',
    targetRoles: ['ML Engineer', 'AI Engineer', 'Deep Learning Engineer', 'NLP Engineer'],
    estimatedMonths: 14,
  },
  {
    id: 'web-development',
    name: 'Full-Stack Web Development',
    description: 'Design and build modern web applications from frontend to backend',
    targetRoles: ['Frontend Developer', 'Backend Developer', 'Full-Stack Developer', 'Web Architect'],
    estimatedMonths: 10,
  },
  {
    id: 'cloud-engineering',
    name: 'Cloud Engineering',
    description: 'Design, deploy, and manage cloud infrastructure and services',
    targetRoles: ['Cloud Engineer', 'DevOps Engineer', 'Cloud Architect', 'SRE'],
    estimatedMonths: 11,
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    description: 'Protect systems, networks, and data from digital threats',
    targetRoles: ['Security Analyst', 'Penetration Tester', 'Security Engineer', 'SOC Analyst'],
    estimatedMonths: 12,
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    description: 'Build and maintain data pipelines and infrastructure for analytics',
    targetRoles: ['Data Engineer', 'ETL Developer', 'Big Data Engineer', 'Data Platform Engineer'],
    estimatedMonths: 11,
  },
] as const;

export type CareerPathId = typeof CAREER_PATHS[number]['id'];

export const CAREER_PATH_IDS = CAREER_PATHS.map((p) => p.id);
