export class AiService {
  async chat(userId: string, message: string) {
    let intent = 'general';
    if (message.toLowerCase().includes('skill')) intent = 'skill question';
    else if (message.toLowerCase().includes('recommend')) intent = 'recommendation question';
    else if (message.toLowerCase().includes('path')) intent = 'learning path question';

    return {
      response: `Based on your query, it seems like a ${intent}. I am here to help you achieve your goals!`,
      intent,
      suggestions: ['Tell me more about my skills', 'Recommend a course']
    };
  }

  async explain(userId: string, recommendationId: string) {
    return {
      text: 'This recommendation is given because it directly matches your skill gap in React, which is required for your goal of Frontend Developer.',
    };
  }

  async onboarding(userId: string, step: number, answer: string) {
    const steps = [
      'What is your current experience level?',
      'What are your primary interests or skills?',
      'What are your career goals?',
      'What is your preferred learning style?'
    ];
    
    if (step >= steps.length) {
      return { status: 'complete', summary: 'Onboarding completed!' };
    }
    
    return { status: 'in_progress', nextQuestion: steps[step], step: step + 1 };
  }

  async getInsights(userId: string) {
    return {
      improvingSkills: ['JavaScript', 'React'],
      focusAreas: ['Node.js'],
      pace: 'You are learning faster than 80% of users in this path.'
    };
  }
}
