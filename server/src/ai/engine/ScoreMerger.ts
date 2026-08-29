import { ScoredCandidate } from './strategies/IRecommendationStrategy';

export class ScoreMerger {
  /**
   * Merges scores from multiple strategies for the same candidate items.
   * Final score is sum(strategy.weight * strategy.score).
   */
  mergeScores(strategyOutputs: Array<{ name?: string; weight: number; results: ScoredCandidate[] }>): ScoredCandidate[] {
    const mergedMap = new Map<string, ScoredCandidate & { strategyScores: Record<string, number> }>();

    for (const output of strategyOutputs) {
      const weight = output.weight;
      const strategyName = output.name || 'strategy';

      for (const candidate of output.results) {
        const key = `${candidate.itemType}:${candidate.itemId}`;
        if (!mergedMap.has(key)) {
          mergedMap.set(key, {
            itemId: candidate.itemId,
            itemType: candidate.itemType,
            score: 0,
            factors: [],
            strategyScores: {},
          });
        }

        const merged = mergedMap.get(key)!;
        merged.score += candidate.score * weight;
        merged.factors.push(...candidate.factors);
        merged.strategyScores[strategyName] = candidate.score;
      }
    }

    const mergedList = Array.from(mergedMap.values());

    // Clamp score to strict [0, 1] range without relative max distortion
    for (const item of mergedList) {
      item.score = Math.min(1.0, Math.max(0.0, item.score));
    }

    return mergedList.sort((a, b) => b.score - a.score);
  }
}
