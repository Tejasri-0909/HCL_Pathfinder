import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './strategies/IRecommendationStrategy';
import { ScoreMerger } from './ScoreMerger';
import { Ranker } from './Ranker';
import { logger } from '../../utils/logger';

export class RecommendationEngine {
  private strategies: IRecommendationStrategy[] = [];
  private scoreMerger: ScoreMerger;
  private ranker: Ranker;

  constructor(strategies: IRecommendationStrategy[]) {
    this.strategies = strategies;
    this.scoreMerger = new ScoreMerger();
    this.ranker = new Ranker();
  }

  addStrategy(strategy: IRecommendationStrategy) {
    this.strategies.push(strategy);
  }

  removeStrategy(strategyName: string) {
    this.strategies = this.strategies.filter(s => s.name !== strategyName);
  }

  async generateRecommendations(
    context: RecommendationContext,
    allCourses: any[],
    allProjects: any[]
  ): Promise<ScoredCandidate[]> {
    try {
      const allCandidates = [...allCourses, ...allProjects];

      // 1. Run all strategies in parallel
      const strategyPromises = this.strategies.map(async (strategy) => {
        const results = await strategy.score(allCandidates, context);
        return { name: strategy.name, weight: strategy.weight, results };
      });

      const strategyOutputs = await Promise.all(strategyPromises);

      // 2. Merge scores
      const mergedScores = this.scoreMerger.mergeScores(strategyOutputs);

      // 3. Rank and filter
      const rankedResults = this.ranker.rank(mergedScores, context);

      // 4. Return final list
      return rankedResults;
    } catch (error) {
      logger.error('Error generating recommendations:', error);
      throw error;
    }
  }
}
