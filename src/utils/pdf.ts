import jsPDF from 'jspdf';
import { FitnessPlan, UserDetails } from '@/types/fitness';

export function exportPlanToPDF(userDetails: UserDetails, fitnessPlan: FitnessPlan): void {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 20;
    const lineHeight = 7;
    const margin = 15;

    // Helper function to add text with auto-wrapping
    const addWrappedText = (text: string, fontSize = 10, isBold = false) => {
        doc.setFontSize(fontSize);
        if (isBold) {
            doc.setFont('Helvetica', 'bold');
        } else {
            doc.setFont('Helvetica', 'normal');
        } const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
        doc.text(lines, margin, yPosition);
        yPosition += lines.length * lineHeight + 5;

        if (yPosition > pageHeight - 20) {
            doc.addPage();
            yPosition = 20;
        }
    };

    // Title
    addWrappedText(`${userDetails.name}'s Personalized Fitness Plan`, 16, true);
    addWrappedText(`Generated on ${new Date().toLocaleDateString()}`, 10);

    // User Details
    addWrappedText('User Profile', 12, true);
    addWrappedText(
        `Age: ${userDetails.age} | Gender: ${userDetails.gender} | Height: ${userDetails.height}cm | Weight: ${userDetails.weight}kg`,
        9
    );
    addWrappedText(`Goal: ${userDetails.fitnessGoal} | Level: ${userDetails.fitnessLevel}`, 9);

    // Motivation Quote
    addWrappedText('Daily Motivation', 12, true);
    addWrappedText(`"${fitnessPlan.motivationQuote}"`, 10);

    // Workout Plan Overview
    addWrappedText('Workout Plan Overview', 12, true);
    addWrappedText(fitnessPlan.workoutPlan.overview, 9);

    // Workout Tips
    addWrappedText('Workout Tips:', 11, true);
    fitnessPlan.workoutPlan.tips.forEach(tip => {
        addWrappedText(`• ${tip}`, 9);
    });

    // Progression Plan
    addWrappedText('Progression Plan:', 11, true);
    addWrappedText(fitnessPlan.workoutPlan.progressionPlan, 9);

    // Diet Plan Overview
    addWrappedText('Diet Plan Overview', 12, true);
    addWrappedText(fitnessPlan.dietPlan.overview, 9);

    // Macro Breakdown
    addWrappedText('Daily Macro Breakdown:', 11, true);
    const macro = fitnessPlan.dietPlan.macroBreakdown;
    addWrappedText(
        `Calories: ${macro.totalCalories} | Protein: ${macro.protein}g | Carbs: ${macro.carbs}g | Fats: ${macro.fats}g`,
        9
    );

    // Diet Tips
    addWrappedText('Nutrition Tips:', 11, true);
    fitnessPlan.dietPlan.tips.forEach(tip => {
        addWrappedText(`• ${tip}`, 9);
    });

    // Hydration Guide
    addWrappedText('Hydration Guide:', 11, true);
    addWrappedText(fitnessPlan.dietPlan.hydrationGuide, 9);

    // Save the PDF
    doc.save(`${userDetails.name}_Fitness_Plan.pdf`);
}
