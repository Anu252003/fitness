'use client';

import { useState } from 'react';
import { FitnessPlan, UserDetails } from '@/types/fitness';
import { motion } from 'framer-motion';
import { Download, RotateCcw, Volume2, Bookmark } from 'lucide-react';
import { exportPlanToPDF } from '@/utils/pdf';
import { generateImageForExercise, generateImageForMeal } from '@/lib/ai';

interface ResultsDisplayProps {
    userDetails: UserDetails;
    fitnessPlan: FitnessPlan;
    onRegenerate: () => void;
    onSave: () => void;
    isSaving?: boolean;
}

export default function ResultsDisplay({
    userDetails,
    fitnessPlan,
    onRegenerate,
    onSave,
    isSaving,
}: ResultsDisplayProps) {
    const [activeTab, setActiveTab] = useState<'workout' | 'diet' | 'motivation'>('motivation');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [loadingImages, setLoadingImages] = useState<Set<string>>(new Set());

    const handleExportPDF = () => {
        exportPlanToPDF(userDetails, fitnessPlan);
    };

    const handleTextToSpeech = async (text: string) => {
        const apiKey = process.env.NEXT_PUBLIC_ELEVENLABS_API_KEY;

        if (!apiKey || apiKey === 'your_elevenlabs_api_key_here') {
            alert('ElevenLabs API key not configured.\n\nTo enable voice features:\n1. Sign up at https://elevenlabs.io/\n2. Copy your API key\n3. Add it to .env.local as NEXT_PUBLIC_ELEVENLABS_API_KEY\n4. Restart the dev server');
            return;
        }

        setIsSpeaking(true);
        try {
            const voiceId = 'EXAVITQu4vr4xnSDxMaL';
            const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'xi-api-key': apiKey,
                },
                body: JSON.stringify({
                    text,
                    model_id: 'eleven_monolingual_v1',
                    voice_settings: {
                        stability: 0.5,
                        similarity_boost: 0.75,
                    },
                }),
            });

            if (response.ok) {
                const audioBlob = await response.blob();
                const audioUrl = URL.createObjectURL(audioBlob);
                const audio = new Audio(audioUrl);
                audio.play();
            } else if (response.status === 401) {
                alert('ElevenLabs API key is invalid or expired');
            } else {
                alert(`Voice generation failed: ${response.statusText}`);
            }
        } catch (error) {
            console.error('Text-to-speech error:', error);
            alert('Failed to generate audio. Check console for details.');
        } finally {
            setIsSpeaking(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5 },
        },
    };

    return (
        <motion.div
            className="max-w-4xl mx-auto space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <motion.div variants={itemVariants} className="text-center">
                <h1 className="text-4xl font-bold mb-2">Your Personalized Fitness Plan</h1>
                <p className="text-gray-600 dark:text-gray-400">
                    Welcome, <span className="font-semibold">{userDetails.name}</span>! Your AI-generated plan is ready.
                </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center">
                <button
                    onClick={handleExportPDF}
                    className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
                >
                    <Download size={20} />
                    Export PDF
                </button>
                <button
                    onClick={onSave}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-6 py-2 rounded-lg transition-colors"
                >
                    <Bookmark size={20} />
                    {isSaving ? 'Saving...' : 'Save Plan'}
                </button>
                <button
                    onClick={onRegenerate}
                    className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors"
                >
                    <RotateCcw size={20} />
                    Regenerate
                </button>
            </motion.div>

            {/* Motivation Quote */}
            <motion.div
                variants={itemVariants}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 rounded-lg"
            >
                <h2 className="text-2xl font-bold mb-4">Daily Motivation</h2>
                <p className="text-lg italic">"{fitnessPlan.motivationQuote}"</p>
            </motion.div>

            {/* Tabs */}
            <motion.div variants={itemVariants} className="flex gap-4 border-b border-gray-300 dark:border-gray-700">
                <button
                    onClick={() => setActiveTab('motivation')}
                    className={`px-6 py-3 font-semibold transition-colors ${activeTab === 'motivation'
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                        }`}
                >
                    Motivation
                </button>
                <button
                    onClick={() => setActiveTab('workout')}
                    className={`px-6 py-3 font-semibold transition-colors ${activeTab === 'workout'
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                        }`}
                >
                    Workout Plan
                </button>
                <button
                    onClick={() => setActiveTab('diet')}
                    className={`px-6 py-3 font-semibold transition-colors ${activeTab === 'diet'
                        ? 'text-blue-600 dark:text-blue-400 border-b-2 border-blue-600'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300'
                        }`}
                >
                    Diet Plan
                </button>
            </motion.div>

            {/* Content */}
            <motion.div variants={itemVariants} className="space-y-6">
                {activeTab === 'motivation' && (
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold">Your Fitness Journey Starts Now</h3>
                        <p className="text-gray-700 dark:text-gray-300">{fitnessPlan.motivationQuote}</p>
                        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Tips for Success:</h4>
                            <ul className="space-y-2">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600 dark:text-blue-400">•</span>
                                    <span>Stay consistent with your workout schedule</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600 dark:text-blue-400">•</span>
                                    <span>Follow the meal plan and stay hydrated</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600 dark:text-blue-400">•</span>
                                    <span>Get adequate sleep and manage stress</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-600 dark:text-blue-400">•</span>
                                    <span>Track your progress weekly</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                )}

                {activeTab === 'workout' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">{fitnessPlan.workoutPlan.title}</h3>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">{fitnessPlan.workoutPlan.overview}</p>
                            <button
                                onClick={() => handleTextToSpeech(fitnessPlan.workoutPlan.overview)}
                                disabled={isSpeaking}
                                className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition-colors mb-4"
                            >
                                <Volume2 size={18} />
                                {isSpeaking ? 'Playing...' : 'Listen to Plan'}
                            </button>
                        </div>

                        <div className="grid gap-4">
                            {fitnessPlan.workoutPlan.dailyRoutines.slice(0, 3).map((routine, idx) => (
                                <div key={idx} className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                                    <h4 className="font-semibold text-lg mb-2">{routine.day}</h4>
                                    {routine.restDay ? (
                                        <p className="text-gray-600 dark:text-gray-400">Rest Day - Focus on recovery and hydration</p>
                                    ) : (
                                        <div className="space-y-2">
                                            {routine.exercises.slice(0, 2).map((exercise, eIdx) => (
                                                <div key={eIdx} className="text-sm">
                                                    <p className="font-medium">
                                                        {exercise.name}: {exercise.sets} sets x {exercise.reps} reps
                                                    </p>
                                                    <p className="text-gray-600 dark:text-gray-400">Rest: {exercise.restTime}s</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Progression Plan</h4>
                            <p className="text-gray-700 dark:text-gray-300">{fitnessPlan.workoutPlan.progressionPlan}</p>
                        </div>
                    </div>
                )}

                {activeTab === 'diet' && (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">{fitnessPlan.dietPlan.title}</h3>
                            <p className="text-gray-700 dark:text-gray-300 mb-4">{fitnessPlan.dietPlan.overview}</p>
                            <button
                                onClick={() => handleTextToSpeech(fitnessPlan.dietPlan.overview)}
                                disabled={isSpeaking}
                                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 disabled:opacity-50 text-white px-4 py-2 rounded-lg transition-colors mb-4"
                            >
                                <Volume2 size={18} />
                                {isSpeaking ? 'Playing...' : 'Listen to Plan'}
                            </button>
                        </div>

                        <div className="grid gap-2">
                            <h4 className="font-semibold">Daily Macro Breakdown</h4>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Calories</p>
                                    <p className="text-xl font-bold">{fitnessPlan.dietPlan.macroBreakdown.totalCalories}</p>
                                </div>
                                <div className="bg-red-100 dark:bg-red-900 p-3 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Protein</p>
                                    <p className="text-xl font-bold">{fitnessPlan.dietPlan.macroBreakdown.protein}g</p>
                                </div>
                                <div className="bg-yellow-100 dark:bg-yellow-900 p-3 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Carbs</p>
                                    <p className="text-xl font-bold">{fitnessPlan.dietPlan.macroBreakdown.carbs}g</p>
                                </div>
                                <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-lg">
                                    <p className="text-sm text-gray-600 dark:text-gray-400">Fats</p>
                                    <p className="text-xl font-bold">{fitnessPlan.dietPlan.macroBreakdown.fats}g</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Sample Daily Meals</h4>
                            {fitnessPlan.dietPlan.dailyMeals[0] && (
                                <div className="space-y-2 text-sm">
                                    <p>
                                        <span className="font-medium">Breakfast:</span> {fitnessPlan.dietPlan.dailyMeals[0].breakfast.name}
                                    </p>
                                    <p>
                                        <span className="font-medium">Lunch:</span> {fitnessPlan.dietPlan.dailyMeals[0].lunch.name}
                                    </p>
                                    <p>
                                        <span className="font-medium">Dinner:</span> {fitnessPlan.dietPlan.dailyMeals[0].dinner.name}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg">
                            <h4 className="font-semibold mb-2">Hydration Guide</h4>
                            <p className="text-gray-700 dark:text-gray-300">{fitnessPlan.dietPlan.hydrationGuide}</p>
                        </div>
                    </div>
                )}
            </motion.div>
        </motion.div>
    );
}
