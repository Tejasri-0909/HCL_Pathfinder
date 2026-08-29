// Generator function to create 50 realistic courses covering all core engineering & data domains
export function generateCourses(skills: any[]) {
  const providers = ['Coursera', 'Udemy', 'edX', 'Pluralsight', 'freeCodeCamp', 'AWS Training'];

  const getSkill = (name: string) => skills.find(s => s.name === name);

  const courseTemplates = [
    // 1. Data Science
    { title: 'Python for Data Science', category: 'Data Science', provider: 'Coursera', difficulty: 'beginner', mainSkill: 'Python', taught: ['Python', 'Pandas', 'NumPy'], paths: ['Data Scientist', 'Data Analyst'], hours: 40 },
    { title: 'Data Analysis with Pandas and Python', category: 'Data Science', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'Python', taught: ['Python', 'Pandas'], paths: ['Data Scientist', 'Data Analyst'], hours: 30 },
    // 2. AI / Machine Learning
    { title: 'Machine Learning A-Z', category: 'AI / Machine Learning', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'Machine Learning', taught: ['Machine Learning', 'Python', 'Scikit-learn'], paths: ['Machine Learning Engineer', 'Data Scientist'], hours: 45 },
    { title: 'Deep Learning with TensorFlow', category: 'AI / Machine Learning', provider: 'Coursera', difficulty: 'advanced', mainSkill: 'Machine Learning', taught: ['Machine Learning', 'Python'], paths: ['Machine Learning Engineer'], hours: 50 },
    // 3. Frontend Development
    { title: 'Complete React Web Developer', category: 'Frontend Development', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'React', taught: ['React', 'JavaScript', 'HTML', 'CSS'], paths: ['Frontend Developer', 'Full Stack Developer'], hours: 50 },
    { title: 'Advanced CSS and Sass', category: 'Frontend Development', provider: 'Coursera', difficulty: 'intermediate', mainSkill: 'CSS', taught: ['CSS', 'HTML'], paths: ['Frontend Developer'], hours: 20 },
    { title: 'TypeScript for Developers', category: 'Frontend Development', provider: 'Pluralsight', difficulty: 'intermediate', mainSkill: 'TypeScript', taught: ['TypeScript', 'JavaScript'], paths: ['Frontend Developer', 'Full Stack Developer'], hours: 25 },
    // 4. Backend Development
    { title: 'Building REST APIs with Node.js', category: 'Backend Development', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'Node.js', taught: ['Node.js', 'Express'], paths: ['Backend Developer', 'Full Stack Developer'], hours: 25 },
    { title: 'Flask API Development', category: 'Backend Development', provider: 'freeCodeCamp', difficulty: 'beginner', mainSkill: 'Python', taught: ['Python', 'REST APIs'], paths: ['Backend Developer'], hours: 18 },
    // 5. Web Development
    { title: 'JavaScript Full Stack Development', category: 'Web Development', provider: 'freeCodeCamp', difficulty: 'intermediate', mainSkill: 'JavaScript', taught: ['JavaScript', 'HTML', 'Node.js'], paths: ['Full Stack Developer', 'Web Developer'], hours: 60 },
    { title: 'Web Development Foundations', category: 'Web Development', provider: 'edX', difficulty: 'beginner', mainSkill: 'HTML', taught: ['HTML', 'CSS', 'JavaScript'], paths: ['Web Developer', 'Frontend Developer'], hours: 35 },
    // 6. Cloud
    { title: 'AWS Cloud Practitioner Essentials', category: 'Cloud', provider: 'AWS Training', difficulty: 'beginner', mainSkill: 'AWS', taught: ['AWS', 'Cloud Computing'], paths: ['Cloud Engineer', 'DevOps Engineer'], hours: 15 },
    { title: 'AWS Solutions Architect Associate', category: 'Cloud', provider: 'Coursera', difficulty: 'advanced', mainSkill: 'AWS', taught: ['AWS', 'Cloud Architecture'], paths: ['Cloud Engineer'], hours: 45 },
    // 7. DevOps
    { title: 'Docker Mastery', category: 'DevOps', provider: 'edX', difficulty: 'intermediate', mainSkill: 'Docker', taught: ['Docker', 'Linux'], paths: ['DevOps Engineer', 'Backend Developer'], hours: 30 },
    { title: 'Kubernetes for Developers', category: 'DevOps', provider: 'Pluralsight', difficulty: 'advanced', mainSkill: 'Kubernetes', taught: ['Kubernetes', 'Docker'], paths: ['DevOps Engineer'], hours: 35 },
    { title: 'DevOps Practices and Tools', category: 'DevOps', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'CI/CD', taught: ['CI/CD', 'Docker', 'Linux'], paths: ['DevOps Engineer'], hours: 40 },
    // 8. Cybersecurity
    { title: 'Ethical Hacking Boot Camp', category: 'Cybersecurity', provider: 'Udemy', difficulty: 'intermediate', mainSkill: 'Ethical Hacking', taught: ['Ethical Hacking', 'Linux'], paths: ['Security Analyst', 'Cybersecurity Specialist'], hours: 55 },
    { title: 'Cybersecurity Fundamentals', category: 'Cybersecurity', provider: 'Coursera', difficulty: 'beginner', mainSkill: 'Network Security', taught: ['Network Security', 'Cybersecurity'], paths: ['Security Analyst'], hours: 25 },
    // 9. Data Engineering
    { title: 'Data Engineering with Apache Spark', category: 'Data Engineering', provider: 'Coursera', difficulty: 'advanced', mainSkill: 'Apache Spark', taught: ['Apache Spark', 'Python'], paths: ['Data Engineer'], hours: 60 },
    { title: 'SQL for Beginners and Data Engineering', category: 'Data Engineering', provider: 'Udemy', difficulty: 'beginner', mainSkill: 'SQL', taught: ['SQL', 'Databases'], paths: ['Data Engineer', 'Data Analyst'], hours: 20 },
  ];

  const courses: any[] = [];

  for (let i = 0; i < 50; i++) {
    const template = courseTemplates[i % courseTemplates.length];
    const skillObj = getSkill(template.mainSkill);
    const provider = providers[i % providers.length];

    const title = `${template.title}${i >= courseTemplates.length ? ` (Part ${Math.floor(i / courseTemplates.length) + 1})` : ''}`.trim();
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

    courses.push({
      title: title,
      slug: slug,
      description: `Comprehensive course on ${template.mainSkill} in ${template.category}. Learn through hands-on projects, practical exercises, and real-world domain scenarios.`,
      category: template.category,
      provider: provider,
      difficultyLevel: template.difficulty,
      estimatedHours: template.hours + (i % 5),
      skillsTaught: template.taught.map(t => ({
        skillName: t,
        proficiencyGained: template.difficulty === 'beginner' ? 2 : template.difficulty === 'intermediate' ? 3 : 4,
      })),
      prerequisites: i % 4 === 0 && skillObj ? [{
        skillName: template.taught[0],
        minimumLevel: 1,
      }] : [],
      modules: [
        { title: 'Introduction & Foundations', description: 'Overview and environment setup.', estimatedHours: 3, order: 1 },
        { title: 'Core Concepts & Hands-on Lab', description: 'Deep dive into essential techniques.', estimatedHours: 12, order: 2 },
        { title: 'Advanced Applications & Project', description: 'Real-world project implementation.', estimatedHours: 10, order: 3 },
      ],
      careerPaths: template.paths,
      tags: [...template.taught, template.category, provider.toLowerCase()],
      rating: 4.5 + ((i % 5) * 0.1),
      totalRatings: 120 + (i * 15),
      isActive: true,
    });
  }

  return courses;
}
