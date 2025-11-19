'use client';

import { useState } from 'react';
import UserForm from '@/components/UserForm';
import ResultsDisplay from '@/components/ResultsDisplay';
import { UserDetails, FitnessPlan } from '@/types/fitness';
import { generateFitnessPlan } from '@/lib/ai';
import { savePlanToLocalStorage, generatePlanId } from '@/utils/storage';

export default function Home() {
  const [fitnessPlan, setFitnessPlan] = useState<FitnessPlan | null>(null);
  const [userDetails, setUserDetails] = useState<UserDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleFormSubmit = async (details: UserDetails) => {
    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateFitnessPlan(details);
      setUserDetails(details);
      setFitnessPlan(plan);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate plan. Please check your API keys.';
      setError(errorMessage);
      console.error('Error generating plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = async () => {
    if (!userDetails) return;
    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateFitnessPlan(userDetails);
      setFitnessPlan(plan);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to regenerate plan';
      setError(errorMessage);
      console.error('Error regenerating plan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSavePlan = async () => {
    if (!userDetails || !fitnessPlan) return;

    setIsSaving(true);
    try {
      savePlanToLocalStorage({
        id: generatePlanId(),
        userDetails,
        fitnessPlan,
        savedAt: new Date().toISOString(),
      });
      alert('Plan saved successfully to your device!');
    } catch (err) {
      alert('Failed to save plan');
      console.error('Error saving plan:', err);
    } finally {
      setIsSaving(false);
    }
  };

  if (fitnessPlan && userDetails) {
    return (
      <div className="space-y-8">
        <ResultsDisplay
          userDetails={userDetails}
          fitnessPlan={fitnessPlan}
          onRegenerate={handleRegenerate}
          onSave={handleSavePlan}
          isSaving={isSaving}
        />
        <button
          onClick={() => {
            setFitnessPlan(null);
            setUserDetails(null);
          }}
          className="w-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-semibold py-3 rounded-lg transition-colors"
        >
          ← Create New Plan
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold">
          Your Personal AI Fitness Coach
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Get a customized workout and diet plan in seconds, powered by advanced AI
        </p>
        <div className="flex justify-center gap-4 text-sm">
          <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 rounded-full">
            🧠 AI-Powered
          </span>
          <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-900 dark:text-green-200 rounded-full">
            🔊 Voice & Images
          </span>
          <span className="px-3 py-1 bg-purple-100 dark:bg-purple-900 text-purple-900 dark:text-purple-200 rounded-full">
            📱 Personalized
          </span>
        </div>
      </div>

      {error && (
        <div className="bg-red-100 dark:bg-red-900 text-red-900 dark:text-red-200 p-4 rounded-lg">
          <p className="font-semibold mb-2">Error</p>
          <p>{error}</p>
          <p className="text-sm mt-2">
            Make sure to add your API keys to <code className="bg-red-200 dark:bg-red-800 px-1 rounded">.env.local</code>
          </p>
        </div>
      )}

      <UserForm onSubmit={handleFormSubmit} isLoading={isLoading} />

      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="p-6 bg-blue-50 dark:bg-blue-950 rounded-lg">
          <div className="text-3xl mb-2">🏋️</div>
          <h3 className="font-semibold mb-2">Workout Plans</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            AI-generated 7-day workout routines tailored to your goals and fitness level
          </p>
        </div>
        <div className="p-6 bg-green-50 dark:bg-green-950 rounded-lg">
          <div className="text-3xl mb-2">🥗</div>
          <h3 className="font-semibold mb-2">Diet Plans</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Personalized meal plans with macro breakdowns matching your dietary preferences
          </p>
        </div>
        <div className="p-6 bg-purple-50 dark:bg-purple-950 rounded-lg">
          <div className="text-3xl mb-2">🔊</div>
          <h3 className="font-semibold mb-2">Voice & Images</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Listen to your plans and view AI-generated images of exercises and meals
          </p>
        </div>
      </div>
    </div>
  );
}
