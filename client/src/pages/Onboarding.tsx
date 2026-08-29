import React from 'react';
import { OnboardingWizard } from '@/components/onboarding/OnboardingWizard';
import { Sparkles } from 'lucide-react';

export default function Onboarding() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto mb-8 flex items-center justify-center space-x-2">
        <Sparkles className="w-8 h-8 text-indigo-600" />
        <h1 className="text-3xl font-bold text-gray-900">Let's build your path</h1>
      </div>
      
      <OnboardingWizard />
    </div>
  );
}
