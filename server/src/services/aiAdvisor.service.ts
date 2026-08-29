import { UserContextService, StructuredLearnerContext } from './userContext.service';
import { LLMProvider } from '../ai/providers/LLMProvider';
import { IAIProvider } from '../ai/providers/IAIProvider';
import { IntentExtractorService } from './intentExtractor.service';
import AIConversation from '../models/AIConversation.model';

export class AIAdvisorService {
  private userContextService = new UserContextService();
  private llmProvider: IAIProvider = new LLMProvider();
  private intentExtractor = new IntentExtractorService();

  async processChat(userId: string, userMessage: string) {
    if (!userMessage || !userMessage.trim()) {
      throw new Error('Message content cannot be empty');
    }

    // 1. Process natural language intent extraction
    const intentResult = await this.intentExtractor.processNaturalLanguageInput(userId, userMessage);

    // 2. Fetch updated structured learner context (includes unified nextAction)
    const context = await this.userContextService.getLearnerContext(userId);
    let answer = '';
    let providerUsed = 'DeterministicEngine';

    if (this.llmProvider.isAvailable()) {
      try {
        const aiRes = await this.llmProvider.generateCompletion({
          userQuestion: userMessage,
          context,
        });
        answer = aiRes.answer;
        providerUsed = aiRes.providerName;
      } catch (err: any) {
        console.warn('AI Provider error, falling back to deterministic engine:', err.message);
        answer = this.generateDeterministicResponse(userMessage, context);
      }
    } else {
      answer = this.generateDeterministicResponse(userMessage, context);
    }

    if (intentResult.actionTakenMessage) {
      answer = `${intentResult.actionTakenMessage}\n\n${answer}`;
    }

    const contextSummary = {
      targetRole: context.targetRole,
      skillsCount: context.currentSkills.length,
      nextRecommendedItem: context.nextAction?.title || context.topRecommendations[0]?.title || 'General Catalog Module',
      pathProgress: context.activeLearningPath?.completionPercentage || 0,
      providerUsed,
      intentDetected: intentResult.intent,
    };

    // Persist conversation into MongoDB Atlas scoped to userId
    try {
      let conv = await AIConversation.findOne({ userId });
      if (!conv) {
        conv = new AIConversation({ userId, messages: [] });
      }

      conv.messages.push({ role: 'user', content: userMessage, createdAt: new Date() });
      conv.messages.push({ role: 'assistant', content: answer, contextUsed: contextSummary, createdAt: new Date() });

      if (conv.messages.length > 50) {
        conv.messages = conv.messages.slice(-50);
      }

      await conv.save();
    } catch (err) {
      console.warn('Could not save conversation history:', err);
    }

    return {
      message: answer,
      contextUsed: contextSummary,
    };
  }

  async getConversationHistory(userId: string) {
    const conv = await AIConversation.findOne({ userId }).lean();
    return conv?.messages || [];
  }

  async clearConversationHistory(userId: string) {
    await AIConversation.deleteOne({ userId });
    return { success: true, message: 'Conversation history cleared.' };
  }

  private generateDeterministicResponse(msg: string, ctx: StructuredLearnerContext): string {
    const query = msg.toLowerCase();

    // 1. "What should I learn next?" / "What should I learn today?" / "What is my next action?"
    if (query.includes('learn next') || query.includes('learn today') || query.includes('study next') || query.includes('next action')) {
      const nextAct = ctx.nextAction;

      if (nextAct && nextAct.type !== 'onboarding') {
        return `Based on your target role as **${ctx.targetRole}**, your single next recommended action is **${nextAct.title}**.\n\n**Reason**: ${nextAct.reason}\nThis item is currently available in your active learning roadmap and all prerequisites are satisfied.`;
      } else if (nextAct && nextAct.type === 'onboarding') {
        return `To recommend your next learning item, please set an active career goal or update your current technical skills in your profile!`;
      }

      const topRec = ctx.topRecommendations[0];
      if (topRec) {
        return `Based on your target role as **${ctx.targetRole}**, your next recommended course is **${topRec.title}** (${topRec.matchScore}% Match).\n\n**Reason**: ${topRec.reason}`;
      }

      return `To recommend your next learning item, please set an active career goal or update your current technical skills in your profile!`;
    }

    // 2. "Why was this course recommended?"
    if (query.includes('why was') || query.includes('why recommended') || query.includes('why is this')) {
      const nextAct = ctx.nextAction;
      if (nextAct && nextAct.type !== 'onboarding') {
        return `**${nextAct.title}** was selected as your next action because it is the active available node in your learning roadmap for **${ctx.targetRole}** and addresses your current skill gaps.\n\nPrerequisites are satisfied, so it is the most effective immediate step for your learning velocity.`;
      }
      return `Recommendations are calculated dynamically by analyzing your target role as **${ctx.targetRole}**, your current skills, identified skill gaps, and course prerequisite requirements.`;
    }

    // 3. "What skills am I missing?"
    if (query.includes('missing') || query.includes('skill gap') || query.includes('skills am i')) {
      if (ctx.skillGaps.length > 0) {
        const gapsList = ctx.skillGaps.map((g) => `- **${g.name}**: Current ${g.currentLevel}/5 (Target ${g.targetLevel}/5)`).join('\n');
        return `Here are the identified skill gaps for your target role as **${ctx.targetRole}**:\n\n${gapsList}\n\nFocusing on these key skills will accelerate your progress toward your target role!`;
      } else if (ctx.currentSkills.length === 0) {
        return `I don't have enough information about your current skills yet. Please assess your technical skills in your profile so I can highlight your exact skill gaps!`;
      }
      return `You currently meet all required skill benchmarks for **${ctx.targetRole}**! You can take capstone projects to reinforce your expertise.`;
    }

    // 4. "How far am I from becoming a Data Scientist?"
    if (query.includes('how far') || query.includes('how close') || query.includes('target role')) {
      const progressPct = ctx.activeLearningPath?.completionPercentage || 0;
      const completedCount = ctx.completedCoursesCount;
      return `You are currently **${progressPct}% complete** on your path toward becoming a **${ctx.targetRole}**.\n\nYou have completed **${completedCount} course(s)** with **${ctx.hoursLearned} hours** learned. Keep up the momentum!`;
    }

    // Default response
    const currentNextTitle = ctx.nextAction?.title || ctx.topRecommendations[0]?.title || 'available in your catalog';
    return `As your PathFinder AI Advisor for **${ctx.targetRole}**, I can help you analyze your skill gaps, explain course recommendations, and plan your weekly study schedule.\n\nYour next recommended action is **${currentNextTitle}**. How can I guide you further?`;
  }
}
