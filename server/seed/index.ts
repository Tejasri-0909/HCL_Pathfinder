import mongoose from 'mongoose';
import { env } from '../src/config/env';
import { logger } from '../src/utils/logger';

// We import models assuming they exist in standard paths. If they don't, this serves as the contract.
const Skill = mongoose.models.Skill || mongoose.model('Skill', new mongoose.Schema({ name: String, slug: String, category: String, description: String, difficultyToLearn: Number, isCore: Boolean }, { strict: false }));
const Course = mongoose.models.Course || mongoose.model('Course', new mongoose.Schema({ title: String, provider: String, difficultyLevel: String, estimatedHours: Number, skillsTaught: Array, prerequisites: Array, modules: Array, careerPaths: Array, tags: Array, type: String }, { strict: false }));
const Project = mongoose.models.Project || mongoose.model('Project', new mongoose.Schema({ title: String, description: String, estimatedHours: Number, difficultyLevel: String, skillsTaught: Array, careerPaths: Array, type: String }, { strict: false }));
const CareerPath = mongoose.models.CareerPath || mongoose.model('CareerPath', new mongoose.Schema({ name: String, description: String, requiredSkills: Array, estimatedTimelineMonths: Number }, { strict: false }));
const Goal = mongoose.models.Goal || mongoose.model('Goal', new mongoose.Schema({ title: String, description: String, targetRole: String, careerPathId: mongoose.Schema.Types.ObjectId, type: String }, { strict: false }));

import { skillsData } from './data/skills.seed';
import { generateCourses } from './data/courses.seed';
import { generateProjects } from './data/projects.seed';
import { careerPathsData } from './data/careerPaths.seed';
import { goalsData } from './data/goals.seed';

async function runSeed() {
  try {
    const mongoUri = env.MONGODB_URI;
    const dbName = env.MONGODB_DATABASE || 'HCL_Pathfinder';
    logger.info(`Connecting to MongoDB at ${mongoUri} [dbName: ${dbName}]`);
    await mongoose.connect(mongoUri, { dbName });

    logger.info('Clearing old seed data (excluding users)...');
    await Skill.deleteMany({});
    await Course.deleteMany({});
    await Project.deleteMany({});
    await CareerPath.deleteMany({});
    await Goal.deleteMany({});

    logger.info('Seeding skills...');
    const createdSkills = await Skill.insertMany(skillsData);
    const skillMap = new Map(createdSkills.map(s => [s.name, s._id]));

    logger.info('Seeding career paths...');
    const mappedCareerPaths = careerPathsData.map(cp => ({
      ...cp,
      requiredSkills: cp.requiredSkills.map(rs => ({
        ...rs,
        skillId: skillMap.get(rs.skillName)
      })).filter(rs => rs.skillId)
    }));
    const createdCareerPaths = await CareerPath.insertMany(mappedCareerPaths);
    const cpMap = new Map(createdCareerPaths.map(cp => [cp.name, cp._id]));

    logger.info('Seeding goals...');
    const mappedGoals = goalsData.map(g => ({
      ...g,
      careerPathId: cpMap.get(g.careerPathName)
    }));
    await Goal.insertMany(mappedGoals);

    logger.info('Seeding courses...');
    const rawCourses = generateCourses(skillsData);
    const mappedCourses = rawCourses.map(c => ({
      ...c,
      skillsTaught: c.skillsTaught.map((st: any) => ({
        ...st,
        skillId: skillMap.get(st.skillName)
      })).filter((st: any) => st.skillId),
      prerequisites: c.prerequisites.map((pr: any) => ({
        ...pr,
        skillId: skillMap.get(pr.skillName)
      })).filter((pr: any) => pr.skillId)
    }));
    await Course.insertMany(mappedCourses);

    logger.info('Seeding projects...');
    const rawProjects = generateProjects(skillsData);
    const mappedProjects = rawProjects.map(p => ({
      ...p,
      skillsTaught: p.skillsTaught.map((st: any) => ({
        ...st,
        skillId: skillMap.get(st.skillName)
      })).filter((st: any) => st.skillId)
    }));
    await Project.insertMany(mappedProjects);

    logger.info('Seeding completed successfully into ' + dbName + '!');
    process.exit(0);
  } catch (error) {
    logger.error('Error during seeding:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  runSeed();
}

export default runSeed;
