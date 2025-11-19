import OpenAI from 'openai';
import { UserDetails, FitnessPlan } from '@/types/fitness';

export async function generateFitnessPlan(userDetails: UserDetails): Promise<FitnessPlan> {
    const apiKey = process.env.OPENAI_API_KEY || process.env.NEXT_PUBLIC_OPENAI_API_KEY;

    if (!apiKey || apiKey === 'your_openai_api_key_here') {
        throw new Error(
            'OpenAI API key not configured.\n\n' +
            'To enable AI plan generation:\n' +
            "1. Go to https://platform.openai.com/account/api-keys\n" +
            "2. Create a new secret key\n" +
            "3. Add it to .env.local as OPENAI_API_KEY=sk-... (recommended) or NEXT_PUBLIC_OPENAI_API_KEY=sk-...\n" +
            "4. Restart the dev server"
        );
    }

    const openai = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true,
    });

    try {
        const workoutPrompt = generateWorkoutPrompt(userDetails);
        const workoutResponse = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            max_tokens: 2000,
            messages: [{ role: 'user', content: workoutPrompt }],
        });

        const dietPrompt = generateDietPrompt(userDetails);
        const dietResponse = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            max_tokens: 2000,
            messages: [{ role: 'user', content: dietPrompt }],
        });

        const motivationResponse = await openai.chat.completions.create({
            model: 'gpt-3.5-turbo',
            max_tokens: 200,
            messages: [
                {
                    role: 'user',
                    content: `Generate a motivational fitness quote for ${userDetails.name}.`,
                },
            ],
        });

        const workoutText = workoutResponse.choices[0].message.content || '';
        const dietText = dietResponse.choices[0].message.content || '';
        const motivationText = motivationResponse.choices[0].message.content || '';

        return {
            workoutPlan: parseWorkoutPlan(workoutText, userDetails),
            dietPlan: parseDietPlan(dietText, userDetails),
            motivationQuote: motivationText.trim(),
            generatedAt: new Date().toISOString(),
        };
    } catch (error) {
        console.error('Error generating fitness plan:', error);
        throw error;
    }
}

function generateWorkoutPrompt(user: UserDetails): string {
    return `Generate a 7-day workout plan as JSON for: ${user.name}, Age: ${user.age}, Goal: ${user.fitnessGoal}. Return only JSON with title, overview, dailyRoutines (with day, restDay, exercises array, notes), tips, progressionPlan.`;
}

function generateDietPrompt(user: UserDetails): string {
    return `Generate a 7-day meal plan as JSON for: ${user.name}, Goal: ${user.fitnessGoal}, Diet: ${user.dietaryPreferences}. Return only JSON with title, overview, dailyMeals (with day, breakfast/lunch/dinner/snacks, totalCalories), macroBreakdown, tips, hydrationGuide.`;
}

function parseWorkoutPlan(text: string, user: UserDetails) {
    try {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) {
            const parsed = JSON.parse(match[0]);
            return {
                title: parsed.title || `${user.name}'s Workout Plan`,
                overview: parsed.overview || 'Personalized routine',
                dailyRoutines: (parsed.dailyRoutines || []).slice(0, 7),
                tips: parsed.tips || [],
                progressionPlan: parsed.progressionPlan || 'Progress weekly',
            };
        }
    } catch (e) {
        console.error('Parse error:', e);
    }

    return defaultWorkoutPlan(user);
}

function parseDietPlan(text: string, user: UserDetails) {
    try {
        const match = text.match(/\{[\s\S]*\}/);
        if (match) {
            const parsed = JSON.parse(match[0]);
            return {
                title: parsed.title || `${user.name}'s Diet Plan`,
                overview: parsed.overview || 'Nutrition plan',
                dailyMeals: (parsed.dailyMeals || []).slice(0, 7),
                macroBreakdown: parsed.macroBreakdown || {
                    totalCalories: 2000,
                    protein: 150,
                    carbs: 250,
                    fats: 67,
                },
                tips: parsed.tips || [],
                hydrationGuide: parsed.hydrationGuide || '3-4 liters daily',
            };
        }
    } catch (e) {
        console.error('Parse error:', e);
    }

    return defaultDietPlan(user);
}

function defaultWorkoutPlan(user: UserDetails) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return {
        title: `${user.name}'s Workout Plan`,
        overview: 'Personalized routine',
        dailyRoutines: days.map((day, i) => ({
            day,
            restDay: [1, 4].includes(i),
            exercises: [
                {
                    name: 'Warm-up',
                    sets: 1,
                    reps: '5-10 mins',
                    restTime: 0,
                    description: 'Dynamic stretching',
                },
            ],
            notes: [1, 4].includes(i) ? 'Rest' : 'Focus on form',
        })),
        tips: ['Stay hydrated', 'Warm up properly'],
        progressionPlan: 'Progress weekly',
    };
}

function defaultDietPlan(user: UserDetails) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return {
        title: `${user.name}'s Diet Plan`,
        overview: 'Nutrition plan',
        dailyMeals: days.map(day => ({
            day,
            breakfast: {
                name: 'Eggs & Oats',
                description: 'High protein',
                calories: 400,
                protein: 25,
                carbs: 45,
                fats: 15,
            },
            lunch: {
                name: 'Chicken & Rice',
                description: 'Balanced',
                calories: 500,
                protein: 40,
                carbs: 60,
                fats: 10,
            },
            dinner: {
                name: 'Fish & Veggies',
                description: 'Lean',
                calories: 450,
                protein: 35,
                carbs: 30,
                fats: 20,
            },
            snacks: [
                {
                    name: 'Protein Shake',
                    description: 'Boost',
                    calories: 150,
                    protein: 25,
                    carbs: 10,
                    fats: 2,
                },
            ],
            totalCalories: 1500,
        })),
        macroBreakdown: {
            totalCalories: 2000,
            protein: 150,
            carbs: 250,
            fats: 67,
        },
        tips: ['Hydrate', 'Eat protein'],
        hydrationGuide: '3-4 liters daily',
    };
}

export async function generateImageForExercise(exerciseName: string): Promise<string> {
    const apiToken = process.env.NEXT_PUBLIC_REPLICATE_API_TOKEN;

    if (!apiToken || apiToken === 'your_replicate_api_token_here') {
        console.warn('Replicate API token not configured. Get one at https://replicate.com/account');
        return '';
    }

    try {
        const response = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: `Professional gym photo of ${exerciseName}`,
                type: 'exercise',
            }),
        });
        const data = await response.json();
        return data.imageUrl || '';
    } catch (error) {
        console.error('Image error:', error);
        return '';
    }
}

export async function generateImageForMeal(mealName: string): Promise<string> {
    const apiToken = process.env.NEXT_PUBLIC_REPLICATE_API_TOKEN;

    if (!apiToken || apiToken === 'your_replicate_api_token_here') {
        console.warn('Replicate API token not configured. Get one at https://replicate.com/account');
        return '';
    }

    try {
        const response = await fetch('/api/generate-image', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: `Professional food photo of ${mealName}`,
                type: 'meal',
            }),
        });
        const data = await response.json();
        return data.imageUrl || '';
    } catch (error) {
        console.error('Image error:', error);
        return '';
    }
}
