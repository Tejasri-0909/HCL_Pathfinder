import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { ChatPanel } from '@/components/ai-assistant/ChatPanel';

export default function AIAssistant() {
  return (
    <PageLayout>
      <div className="space-y-6 max-w-4xl mx-auto w-full">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Learning Assistant</h1>
          <p className="text-gray-500">Ask questions, get explanations, and receive guidance on your learning journey.</p>
        </div>

        <ChatPanel />
      </div>
    </PageLayout>
  );
}
