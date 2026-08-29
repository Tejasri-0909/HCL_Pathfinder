import React from 'react';
import { PageLayout } from '@/components/layout/PageLayout';
import { FeedbackForm } from '@/components/feedback/FeedbackForm';

export default function Feedback() {
  return (
    <PageLayout>
      <div className="space-y-6 max-w-3xl mx-auto w-full">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Share Feedback</h1>
          <p className="text-gray-500">Help us improve the recommendations and platform experience.</p>
        </div>

        <FeedbackForm />
      </div>
    </PageLayout>
  );
}
