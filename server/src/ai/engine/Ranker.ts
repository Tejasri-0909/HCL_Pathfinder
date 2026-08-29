import { ScoredCandidate, RecommendationContext } from './strategies/IRecommendationStrategy';

export class Ranker {
  /**
   * Post-processes and ranks the merged recommendations.
   */
  rank(
    mergedCandidates: ScoredCandidate[],
    context: RecommendationContext,
    options: { limit?: number; diversityLimit?: number } = {}
  ): ScoredCandidate[] {
    const limit = options.limit || 20;
    
    // Filter out already completed courses
    let filtered = mergedCandidates.filter(c => !context.completedCourseIds.has(c.itemId.toString()));

    // Apply difficulty matching (simplified here, more complex in DifficultyMatcher)
    // Apply diversity (limit max from same category/skill)
    // For now, we'll just sort by score and limit
    
    filtered = filtered.sort((a, b) => b.score - a.score);
    
    return filtered.slice(0, limit);
  }
}
