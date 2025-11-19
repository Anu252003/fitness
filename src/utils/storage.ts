import { SavedPlan } from '@/types/fitness';

const STORAGE_KEY = 'fitness_plans';

export function savePlanToLocalStorage(plan: SavedPlan): void {
    try {
        const plans = getAllSavedPlans();
        plans.push(plan);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(plans));
    } catch (error) {
        console.error('Error saving plan to local storage:', error);
    }
}

export function getAllSavedPlans(): SavedPlan[] {
    try {
        const plans = localStorage.getItem(STORAGE_KEY);
        return plans ? JSON.parse(plans) : [];
    } catch (error) {
        console.error('Error retrieving plans from local storage:', error);
        return [];
    }
}

export function getSavedPlanById(id: string): SavedPlan | undefined {
    const plans = getAllSavedPlans();
    return plans.find(plan => plan.id === id);
}

export function deleteSavedPlan(id: string): void {
    try {
        const plans = getAllSavedPlans();
        const filtered = plans.filter(plan => plan.id !== id);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
        console.error('Error deleting plan from local storage:', error);
    }
}

export function generatePlanId(): string {
    return `plan_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}
