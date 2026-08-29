import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, Trash2, Sparkles, BookOpen, Target } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { MessageBubble } from './MessageBubble';
import { aiService } from '@/services/ai.service';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  contextUsed?: any;
}

const SUGGESTIONS = [
  'What should I learn next?',
  'Why was this course recommended?',
  'What skills am I missing for my target role?',
  'Give me a study plan for this week.',
  'How close am I to my target role?',
];

export const ChatPanel: React.FC = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadHistory = async () => {
    try {
      const res = await aiService.getHistory();
      const rawMsgs = res?.data || res || [];
      if (Array.isArray(rawMsgs) && rawMsgs.length > 0) {
        setMessages(
          rawMsgs.map((m: any, idx: number) => ({
            id: m._id || `hist-${idx}`,
            role: m.role,
            content: m.content,
            contextUsed: m.contextUsed,
          }))
        );
      } else {
        setMessages([
          {
            id: 'init-1',
            role: 'assistant',
            content:
              'Hello! I am **PathFinder AI Advisor**. I analyze your live MongoDB profile, skill gaps, career goal, and learning path to give you personalized guidance. How can I help you today?',
          },
        ]);
      }
    } catch (err) {
      console.warn('Error loading chat history:', err);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const res = await aiService.chat(text);
      const payload = res?.data || res || {};
      const responseText = payload.message || 'I have updated your personalized learning guidance based on your profile.';

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseText,
        contextUsed: payload.contextUsed,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: err.response?.data?.message || 'Sorry, I ran into an issue connecting to the AI Advisor engine. Please try again.',
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await aiService.clearHistory();
      setMessages([
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: 'Conversation history cleared. How can I assist you with your learning journey?',
        },
      ]);
    } catch (err) {
      console.error('Error clearing conversation history:', err);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 bg-indigo-600 text-white flex items-center justify-between shadow-md z-10">
        <div className="flex items-center">
          <div className="p-2 bg-indigo-500 rounded-lg mr-3">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm">PathFinder AI Advisor</h3>
            <p className="text-indigo-200 text-xs">Personalized tech career assistant (MongoDB Atlas connected)</p>
          </div>
        </div>
        <Button
          variant="outline"
          onClick={handleClearHistory}
          className="text-xs bg-indigo-700 hover:bg-indigo-800 text-white border-indigo-500 py-1 px-3"
        >
          <Trash2 className="w-3.5 h-3.5 mr-1" /> Clear
        </Button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-50">
        {messages.map((msg) => (
          <div key={msg.id} className="space-y-3">
            <MessageBubble role={msg.role} content={msg.content} />

            {/* Contextual Recommendation Card when provided */}
            {msg.role === 'assistant' && msg.contextUsed?.nextRecommendedItem && (
              <div className="ml-10 max-w-md bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 p-4 rounded-xl shadow-xs">
                <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-700 mb-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  <span>NEXT RECOMMENDED MODULE</span>
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-1">{msg.contextUsed.nextRecommendedItem}</h4>
                <div className="flex items-center justify-between text-xs text-gray-600 mt-2 pt-2 border-t border-indigo-100/60">
                  <span className="flex items-center">
                    <Target className="w-3.5 h-3.5 mr-1 text-indigo-500" /> Role: {msg.contextUsed.targetRole || 'Engineering'}
                  </span>
                  <span className="flex items-center font-medium text-emerald-600">
                    <BookOpen className="w-3.5 h-3.5 mr-1 text-emerald-500" /> Path Progress: {msg.contextUsed.pathProgress}%
                  </span>
                </div>
                <button
                  onClick={() => navigate('/recommendations')}
                  className="w-full mt-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium rounded-lg transition-colors text-center"
                >
                  View Recommendations
                </button>
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 text-gray-500 bg-white w-fit p-3.5 rounded-2xl rounded-tl-sm border border-gray-100 shadow-xs">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            <span className="text-xs text-gray-400 ml-2">PathFinder AI is analyzing your profile...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompts & Input Form */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => handleSend(s)}
              className="whitespace-nowrap px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium hover:bg-indigo-100 transition-colors border border-indigo-100"
            >
              {s}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center space-x-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask PathFinder AI about your career goals, skills, or study plan..."
            className="flex-1 border-gray-300 rounded-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-3 bg-gray-50 text-sm"
          />
          <Button type="submit" disabled={!input.trim() || isLoading} className="bg-indigo-600 text-white p-3 h-auto">
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
};
