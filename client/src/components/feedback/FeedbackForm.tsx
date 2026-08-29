import React, { useState } from 'react';
import { Button } from '@/components/common/Button';
import { RatingWidget } from './RatingWidget';
import { feedbackService } from '@/services/feedback.service';
import { Loader2, CheckCircle2 } from 'lucide-react';

const TAGS = ['too-easy', 'too-hard', 'great-content', 'outdated', 'engaging', 'boring'];

export const FeedbackForm: React.FC = () => {
  const [rating, setRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 || isSubmitting) return;

    try {
      setIsSubmitting(true);
      await feedbackService.submitFeedback({
        rating,
        tags: selectedTags,
        comments: comment,
      });
      setSubmitted(true);
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to submit feedback.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You for Your Feedback!</h3>
        <p className="text-gray-600 text-sm mb-6">
          Your insights help PathFinder AI optimize future recommendation scoring for your career goals.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">
          Submit Another Response
        </Button>
      </div>
    );
  }

  return (
    <form className="bg-white p-6 rounded-xl shadow-sm border border-gray-100" onSubmit={handleSubmit}>
      <h3 className="text-lg font-bold text-gray-900 mb-4">Leave Feedback</h3>
      
      <div className="mb-6 flex justify-center py-4">
        <RatingWidget rating={rating} onChange={setRating} />
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-3">What stood out?</label>
        <div className="flex flex-wrap gap-2">
          {TAGS.map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedTags.includes(tag) 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {tag.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Additional Comments</label>
        <textarea 
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 min-h-[100px] p-3 border text-sm"
          placeholder="Tell us more about your experience..."
        />
      </div>
      
      <Button
        type="submit"
        className="w-full bg-indigo-600 text-white hover:bg-indigo-700"
        disabled={rating === 0 || isSubmitting}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Submitting...
          </span>
        ) : (
          'Submit Feedback'
        )}
      </Button>
    </form>
  );
};
