export interface UserDetails {
    name: string;
    age: number;
    gender: 'male' | 'female' | 'other';
    height: number; // in cm
    weight: number; // in kg
    fitnessGoal: 'weight_loss' | 'muscle_gain' | 'endurance' | 'flexibility' | 'general_fitness';
    fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
    workoutLocation: 'home' | 'gym' | 'outdoor';
    dietaryPreferences: 'vegetarian' | 'non_vegetarian' | 'vegan' | 'keto';
    medicalHistory?: string;
    stressLevel?: 'low' | 'medium' | 'high';
}

export interface WorkoutPlan {
    title: string;
    overview: string;
    dailyRoutines: DailyRoutine[];
    tips: string[];
    progressionPlan: string;
}

export interface DailyRoutine {
    day: string;
    exercises: Exercise[];
    restDay: boolean;
    notes: string;
}

export interface Exercise {
    name: string;
    sets: number;
    reps: string;
    restTime: number; // in seconds
    description: string;
    imageUrl?: string;
}

export interface DietPlan {
    title: string;
    overview: string;
    dailyMeals: DailyMeals[];
    macroBreakdown: MacroBreakdown;
    tips: string[];
    hydrationGuide: string;
}

export interface DailyMeals {
    day: string;
    breakfast: Meal;
    lunch: Meal;
    dinner: Meal;
    snacks: Meal[];
    totalCalories: number;
}

export interface Meal {
    name: string;
    description: string;
    calories: number;
    protein: number;
    carbs: number;
    fats: number;
    imageUrl?: string;
}

export interface MacroBreakdown {
    totalCalories: number;
    protein: number;
    carbs: number;
    fats: number;
}

export interface FitnessPlan {
    workoutPlan: WorkoutPlan;
    dietPlan: DietPlan;
    motivationQuote: string;
    generatedAt: string;
}

export interface SavedPlan {
    id: string;
    userDetails: UserDetails;
    fitnessPlan: FitnessPlan;
    savedAt: string;
}
