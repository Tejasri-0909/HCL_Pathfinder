import Feedback from '../models/Feedback.model';
import { RecommendationService } from './recommendation.service';

export class FeedbackService {
  private recommendationService = new RecommendationService();

  async submitFeedback(userId: string, data: any) {
    const rating = Number(data.rating || 3);
    const targetType = data.targetType || (data.courseId || data.recommendationId ? 'course' : 'platform');
    const targetId = data.targetId || data.courseId || data.recommendationId;

    let sentiment: 'positive' | 'neutral' | 'negative' = 'neutral';
    if (rating >= 4 || data.action === 'like') sentiment = 'positive';
    else if (rating <= 2 || data.action === 'dislike' || data.action === 'not_relevant') sentiment = 'negative';

    const feedbackDoc = await Feedback.create({
      userId,
      targetType,
      targetId,
      rating,
      sentiment,
      comment: data.comment || data.action || '',
      tags: data.tags || [],
    });

    // Trigger event-driven recommendation adaptivity based on user feedback!
    try {
      await this.recommendationService.generateRecommendations(userId);
    } catch (err) {
      console.warn('Recommendation feedback adaptation note:', err);
    }

    return feedbackDoc;
  }

  async getFeedbackHistory(userId: string) {
    return Feedback.find({ userId }).sort({ createdAt: -1 });
  }
}
