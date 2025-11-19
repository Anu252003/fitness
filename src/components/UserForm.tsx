'use client';

import { useState } from 'react';
import { UserDetails } from '@/types/fitness';
import { motion } from 'framer-motion';

interface UserFormProps {
    onSubmit: (details: UserDetails) => Promise<void>;
    isLoading: boolean;
}

export default function UserForm({ onSubmit, isLoading }: UserFormProps) {
    const [formData, setFormData] = useState<UserDetails>({
        name: '',
        age: 25,
        gender: 'male',
        height: 170,
        weight: 70,
        fitnessGoal: 'general_fitness',
        fitnessLevel: 'beginner',
        workoutLocation: 'gym',
        dietaryPreferences: 'non_vegetarian',
        medicalHistory: '',
        stressLevel: 'medium',
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]:
                name === 'age' || name === 'height' || name === 'weight' ? parseFloat(value) : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            alert('Please enter your name');
            return;
        }
        await onSubmit(formData);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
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
        <motion.form
            onSubmit={handleSubmit}
            className="max-w-2xl mx-auto space-y-6"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Name */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Full Name *</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your full name"
                    required
                />
            </motion.div>

            {/* Age, Gender, Height, Weight */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium mb-2">Age</label>
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="10"
                        max="100"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Gender</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Height (cm)</label>
                    <input
                        type="number"
                        name="height"
                        value={formData.height}
                        onChange={handleChange}
                        min="100"
                        max="250"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">Weight (kg)</label>
                    <input
                        type="number"
                        name="weight"
                        value={formData.weight}
                        onChange={handleChange}
                        min="20"
                        max="300"
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
            </motion.div>

            {/* Fitness Goal */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Fitness Goal</label>
                <select
                    name="fitnessGoal"
                    value={formData.fitnessGoal}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="weight_loss">Weight Loss</option>
                    <option value="muscle_gain">Muscle Gain</option>
                    <option value="endurance">Endurance</option>
                    <option value="flexibility">Flexibility</option>
                    <option value="general_fitness">General Fitness</option>
                </select>
            </motion.div>

            {/* Fitness Level */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Current Fitness Level</label>
                <select
                    name="fitnessLevel"
                    value={formData.fitnessLevel}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
            </motion.div>

            {/* Workout Location */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Workout Location</label>
                <select
                    name="workoutLocation"
                    value={formData.workoutLocation}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="home">Home</option>
                    <option value="gym">Gym</option>
                    <option value="outdoor">Outdoor</option>
                </select>
            </motion.div>

            {/* Dietary Preferences */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Dietary Preferences</label>
                <select
                    name="dietaryPreferences"
                    value={formData.dietaryPreferences}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="vegetarian">Vegetarian</option>
                    <option value="non_vegetarian">Non-Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Keto</option>
                </select>
            </motion.div>

            {/* Stress Level */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Stress Level (Optional)</label>
                <select
                    name="stressLevel"
                    value={formData.stressLevel || 'medium'}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>
            </motion.div>

            {/* Medical History */}
            <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium mb-2">Medical History (Optional)</label>
                <textarea
                    name="medicalHistory"
                    value={formData.medicalHistory || ''}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Any injuries, conditions, or medical concerns..."
                    rows={4}
                />
            </motion.div>

            {/* Submit Button */}
            <motion.button
                variants={itemVariants}
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-lg transition-all duration-200"
            >
                {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Generating Your Plan...
                    </span>
                ) : (
                    'Generate My Fitness Plan'
                )}
            </motion.button>
        </motion.form>
    );
}
