export function generateProjects(skills: any[]) {
  const projectTemplates = [
    { title: 'Build a Movie Recommendation System', paths: ['Data Scientist', 'Machine Learning Engineer'], taught: ['Python', 'Machine Learning', 'Pandas'] },
    { title: 'Deploy a Microservices App on Kubernetes', paths: ['DevOps Engineer', 'Cloud Engineer'], taught: ['Kubernetes', 'Docker', 'AWS'] },
    { title: 'Create a Sentiment Analysis Pipeline', paths: ['Machine Learning Engineer', 'Data Scientist'], taught: ['NLP', 'Python', 'TensorFlow'] },
    { title: 'E-commerce MERN Stack App', paths: ['Full Stack Developer', 'Frontend Developer'], taught: ['React', 'Node.js', 'Express', 'JavaScript'] },
    { title: 'Real-time Chat Application', paths: ['Backend Developer', 'Full Stack Developer'], taught: ['Node.js', 'JavaScript', 'System Design'] },
    { title: 'Automated ETL Pipeline', paths: ['Data Engineer'], taught: ['Python', 'ETL Pipelines', 'Airflow', 'SQL'] },
    { title: 'Serverless REST API', paths: ['Backend Developer', 'Cloud Engineer'], taught: ['AWS', 'Serverless', 'Node.js'] },
    { title: 'Security Audit & Penetration Test Report', paths: ['Security Analyst'], taught: ['Ethical Hacking', 'Network Security', 'Security Auditing'] },
  ];

  const projects: any[] = [];

  for (let i = 0; i < 20; i++) {
    const template = projectTemplates[i % projectTemplates.length];
    const title = `${template.title} ${i > 7 ? `(${Math.floor(i/8) + 1})` : ''}`.trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') + `-${i}`;
    
    projects.push({
      title: title,
      slug: slug,
      description: `A portfolio project to demonstrate skills in ${template.taught.join(', ')}.`,
      estimatedHours: 20 + (i * 2),
      difficultyLevel: 3 + (i % 3),
      skillsTaught: template.taught.map(t => ({
        skillName: t,
        level: 3 + (i % 2),
        importance: 4
      })),
      careerPaths: template.paths,
      type: 'project'
    });
  }

  return projects;
}
