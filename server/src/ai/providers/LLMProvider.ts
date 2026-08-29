import { IAIProvider, AICompletionRequest, AICompletionResponse } from './IAIProvider';

export class LLMProvider implements IAIProvider {
  name = 'LLMProvider';

  isAvailable(): boolean {
    return !!process.env.AI_API_KEY && process.env.AI_API_KEY.trim().length > 0;
  }

  async generateCompletion(req: AICompletionRequest): Promise<AICompletionResponse> {
    if (!this.isAvailable()) {
      throw new Error('AI API key not configured in environment variables');
    }

    const apiKey = process.env.AI_API_KEY;
    const model = process.env.AI_MODEL || 'gemini-1.5-flash';
    const provider = process.env.AI_PROVIDER || 'gemini';

    const systemPrompt = `You are "PathFinder AI Advisor", an expert personalized learning assistant for tech career development.
Your responses MUST be grounded EXCLUSIVELY in the authenticated learner's structured context provided below.
DO NOT invent or hallucinate skills, completed courses, progress %, or career goals not present in the context.
If required information is missing, explicitly inform the learner to update their profile or goal.

LEARNER CONTEXT:
- Target Role: ${req.context.targetRole}
- Active Goal: ${req.context.activeGoalTitle}
- Current Skills: ${req.context.currentSkills.map((s) => `${s.name} (${s.level}/5)`).join(', ') || 'None added yet'}
- Skill Gaps: ${req.context.skillGaps.map((g) => `${g.name} (Current: ${g.currentLevel}/5, Target: ${g.targetLevel}/5)`).join(', ') || 'None identified'}
- Completed Courses: ${req.context.completedCourseTitles.join(', ') || 'None completed yet'}
- Learning Path: ${req.context.activeLearningPath ? `${req.context.activeLearningPath.title} (${req.context.activeLearningPath.completionPercentage}% complete, Next: ${req.context.activeLearningPath.nextAvailableNodeTitle})` : 'No active path'}
- Top Recommendations: ${req.context.topRecommendations.map((r) => `${r.title} (${r.matchScore}% match)`).join('; ') || 'None generated'}

GUIDELINES:
- Keep answers concise, encouraging, actionable, and structured with bullet points where appropriate.
- Explain WHY specific recommendations or next steps fit their career goal and current skill gaps.`;

    try {
      let answerText = '';

      if (provider.toLowerCase() === 'gemini') {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const bodyPayload = {
          contents: [
            {
              role: 'user',
              parts: [
                { text: `${systemPrompt}\n\nUSER QUESTION: ${req.userQuestion}` },
              ],
            },
          ],
        };

        const res = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`Gemini API error (${res.status}): ${errText}`);
        }

        const data = await res.json();
        answerText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
      } else {
        // OpenAI / Groq compatible endpoint
        const url = process.env.AI_ENDPOINT || 'https://api.openai.com/v1/chat/completions';
        const bodyPayload = {
          model,
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: req.userQuestion },
          ],
        };

        const res = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(bodyPayload),
        });

        if (!res.ok) {
          const errText = await res.text();
          throw new Error(`AI API error (${res.status}): ${errText}`);
        }

        const data = await res.json();
        answerText = data.choices?.[0]?.message?.content || '';
      }

      if (!answerText.trim()) {
        throw new Error('Empty response from AI API');
      }

      return {
        answer: answerText.trim(),
        providerName: `${provider}:${model}`,
        contextUsed: {
          targetRole: req.context.targetRole,
          skillsCount: req.context.currentSkills.length,
          nextRecommendedItem: req.context.topRecommendations[0]?.title || req.context.activeLearningPath?.nextAvailableNodeTitle,
          pathProgress: req.context.activeLearningPath?.completionPercentage || 0,
        },
      };
    } catch (err: any) {
      console.warn('[LLMProvider] API call failed, delegating to fallback:', err.message);
      throw err;
    }
  }
}
