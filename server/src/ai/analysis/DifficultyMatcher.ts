export class DifficultyMatcher {
  /**
   * Assesses user's overall level from their skills and computes score based on match
   */
  scoreDifficultyMatch(userSkills: Map<string, number>, courseDifficulty: number): number {
    let totalLevel = 0;
    let count = 0;
    
    for (const level of userSkills.values()) {
      totalLevel += level;
      count++;
    }
    
    // Estimate user average level (1-5)
    const userLevel = count > 0 ? Math.round(totalLevel / count) : 1;
    
    const diff = courseDifficulty - userLevel;
    
    if (diff === 0) {
      return 1.0; // Perfect match
    } else if (diff === 1) {
      return 0.7; // Stretch but good
    } else if (diff === -1) {
      return 0.5; // Review
    } else {
      return 0.2; // Too hard or too easy
    }
  }
}
