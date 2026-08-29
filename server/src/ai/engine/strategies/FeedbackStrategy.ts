import { IRecommendationStrategy, RecommendationContext, ScoredCandidate } from './IRecommendationStrategy';

export class FeedbackStrategy implements IRecommendationStrategy {
  name = 'FeedbackSignal';
  weight = 0.05;

  async score(candidates: any[], context: RecommendationContext): Promise<ScoredCandidate[]> {
    const feedbackMap = new Map<string, { sentiment: string; rating: number; action?: string }>();
    (context.feedbackHistory || []).forEach((f: any) => {
      if (f.targetId) {
        feedbackMap.set(f.targetId.toString(), {
          sentiment: f.sentiment,
          rating: f.rating,
          action: f.feedbackType || f.action,
        });
      }
    });

    return candidates.map((item) => {
      const id = item._id.toString();
      const fb = feedbackMap.get(id);

      let score = 0.5; // Neutral baseline
      const factors: Array<{ factor: string; detail: string; weight: number }> = [];

      if (fb) {
        if (fb.sentiment === 'positive' || fb.action === 'like' || fb.rating >= 4) {
          score = 0.9;
          factors.push({
            factor: 'Positive Feedback',
            detail: 'You previously gave positive feedback on this content type.',
            weight: this.weight,
          });
        } else if (fb.sentiment === 'negative' || fb.action === 'dislike' || fb.action === 'not_relevant' || fb.rating <= 2) {
          score = 0.1;
          factors.push({
            factor: 'Negative Feedback',
            detail: 'You previously indicated this module was not relevant or disliked.',
            weight: this.weight,
          });
        } else if (fb.action === 'too_easy') {
          score = item.difficultyLevel === 'Advanced' ? 0.8 : 0.2;
          factors.push({
            factor: 'Difficulty Adjustment',
            detail: 'Adjusted recommendation level based on your "too easy" feedback.',
            weight: this.weight,
          });
        } else if (fb.action === 'too_difficult') {
          score = item.difficultyLevel === 'Beginner' ? 0.8 : 0.2;
          factors.push({
            factor: 'Difficulty Adjustment',
            detail: 'Adjusted recommendation level based on your "too difficult" feedback.',
            weight: this.weight,
          });
        }
      } else {
        factors.push({
          factor: 'Feedback Baseline',
          detail: 'No previous negative feedback recorded for this content.',
          weight: this.weight,
        });
      }

      return {
        itemId: id,
        itemType: item.skillsTaught ? 'course' : 'project',
        score,
        factors,
      };
    });
  }
}
