import path from 'path';
import fs from 'fs';
import { logger } from '../utils/logger';

export interface ICourseIntelligenceProvider {
  getContentRelevance(courseTitle: string, queryTerms: string[]): number;
  getCourseKeywords(courseTitle: string): { word: string; weight: number }[];
  getMetrics(): any;
}

export interface CourseSignature {
  title: string;
  slug: string;
  sampleCount: number;
  topKeywords: { word: string; weight: number }[];
  embedding: number[];
}

export class CourseIntelligenceService implements ICourseIntelligenceProvider {
  private coursesData: Record<string, CourseSignature> = {};
  private metadata: any = null;
  private isLoaded: boolean = false;

  constructor() {
    this.loadArtifacts();
  }

  private loadArtifacts() {
    try {
      const artifactPath = path.resolve(__dirname, '../data/course_nlp_embeddings.json');
      if (fs.existsSync(artifactPath)) {
        const raw = fs.readFileSync(artifactPath, 'utf-8');
        const parsed = JSON.parse(raw);
        this.metadata = parsed.metadata || {};
        this.coursesData = parsed.courses || {};
        this.isLoaded = true;
        logger.info(`CourseIntelligenceService loaded NLP signatures for ${Object.keys(this.coursesData).length} courses.`);
      } else {
        logger.warn(`CourseIntelligenceService artifact not found at ${artifactPath}`);
      }
    } catch (error) {
      logger.error('Error loading CourseIntelligenceService artifacts', error);
    }
  }

  private slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-');
  }

  /**
   * Calculates dynamic NLP content relevance score between 0.0 and 1.0
   * based on matching query terms (skill gaps, target role, interests)
   * against course TF-IDF keywords and feature weights.
   */
  getContentRelevance(courseTitle: string, queryTerms: string[]): number {
    if (!this.isLoaded || !courseTitle || !queryTerms || queryTerms.length === 0) {
      return 0.5; // Default neutral baseline
    }

    const slug = this.slugify(courseTitle);
    const course = this.coursesData[slug];

    // If exact slug match not found, try title substring matching
    const targetCourse = course || Object.values(this.coursesData).find(c =>
      c.title.toLowerCase().includes(courseTitle.toLowerCase()) ||
      courseTitle.toLowerCase().includes(c.title.toLowerCase())
    );

    if (!targetCourse || !targetCourse.topKeywords) {
      return 0.5;
    }

    const normalizedQueries = queryTerms.map(q => q.toLowerCase().trim()).filter(Boolean);
    let matchScore = 0;
    let maxPossibleWeight = 0;

    targetCourse.topKeywords.forEach(kw => {
      const kwWord = kw.word.toLowerCase();
      maxPossibleWeight += kw.weight;

      const isMatch = normalizedQueries.some(q =>
        kwWord.includes(q) || q.includes(kwWord)
      );

      if (isMatch) {
        matchScore += kw.weight * 1.5;
      }
    });

    if (maxPossibleWeight === 0) return 0.5;

    // Normalize between 0.15 and 0.98
    const rawRatio = matchScore / (maxPossibleWeight * 0.3);
    const normalizedScore = Math.min(0.98, Math.max(0.15, rawRatio));

    return Math.round(normalizedScore * 100) / 100;
  }

  getCourseKeywords(courseTitle: string): { word: string; weight: number }[] {
    const slug = this.slugify(courseTitle);
    const course = this.coursesData[slug];
    return course?.topKeywords || [];
  }

  getMetrics(): any {
    return this.metadata;
  }
}

export const courseIntelligenceService = new CourseIntelligenceService();
