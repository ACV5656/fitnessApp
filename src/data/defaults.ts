import type { Exercise, WeeklySchedule } from '../types';

export const DEFAULT_EXERCISES: Exercise[] = [
    { id: '1', name: 'Seated Chest Press', sets: 3, reps: '12-15', completed: false, weight: 0, imageUrl: '/exercises/seated-chest-press.png' },
    { id: '2', name: 'Seated Cable Row', sets: 3, reps: '12-15', completed: false, weight: 0, imageUrl: '/exercises/seated-cable-row.png' },
    { id: '3', name: 'Goblet Box Squat', sets: 3, reps: '10-12', completed: false, weight: 0, imageUrl: '/exercises/goblet-box-squat.png' },
    { id: '4', name: 'Lat Pulldown', sets: 3, reps: '12-15', completed: false, weight: 0, imageUrl: '/exercises/lat-pulldown.png' },
    { id: '5', name: 'Seated Bicep Curls', sets: 3, reps: '12', completed: false, weight: 0, imageUrl: '/exercises/seated-bicep-curls.png' },
    { id: '6', name: 'Dead Bug (Core)', sets: 3, reps: '10/side', completed: false, imageUrl: '/exercises/dead-bug-core.png' },
];

export const DEFAULT_SCHEDULE: WeeklySchedule = [
    {
        day: 'Monday',
        focus: 'Full Body A',
        exercises: ['1', '2', '3', '6'],
        meals: [
            { id: 'm1', name: 'Oatmeal with Berries', type: 'Breakfast', calories: 450, protein: 15 },
            { id: 'm2', name: 'Chicken Salad', type: 'Lunch', calories: 600, protein: 40 },
            { id: 'm3', name: 'Grilled Salmon with Veggies', type: 'Dinner', calories: 700, protein: 45 },
        ]
    },
    {
        day: 'Tuesday',
        focus: 'Rest & Recovery',
        exercises: [],
        meals: [
            { id: 'm4', name: 'Greek Yogurt Parfait', type: 'Breakfast', calories: 350, protein: 20 },
            { id: 'm5', name: 'Turkey Wrap', type: 'Lunch', calories: 550, protein: 35 },
            { id: 'm6', name: 'Lean Beef Stir Fry', type: 'Dinner', calories: 650, protein: 40 },
        ]
    },
    {
        day: 'Wednesday',
        focus: 'Full Body B',
        exercises: ['4', '5', '3', '6'],
        meals: [
            { id: 'm7', name: 'Scrambled Eggs on Toast', type: 'Breakfast', calories: 500, protein: 25 },
            { id: 'm8', name: 'Tuna Salad Bowl', type: 'Lunch', calories: 500, protein: 35 },
            { id: 'm9', name: 'Chicken Curry with Rice', type: 'Dinner', calories: 750, protein: 40 },
        ]
    },
    {
        day: 'Thursday',
        focus: 'Active Rest',
        exercises: [],
        meals: [
            { id: 'm10', name: 'Smoothie Bowl', type: 'Breakfast', calories: 400, protein: 15 },
            { id: 'm11', name: 'Quinoa Salad', type: 'Lunch', calories: 500, protein: 20 },
            { id: 'm12', name: 'Baked Cod with Sweets', type: 'Dinner', calories: 600, protein: 40 },
        ]
    },
    {
        day: 'Friday',
        focus: 'Full Body A',
        exercises: ['1', '2', '3', '6'],
        meals: [
            { id: 'm13', name: 'Protein Pancakes', type: 'Breakfast', calories: 550, protein: 30 },
            { id: 'm14', name: 'Chicken Burrito Bowl', type: 'Lunch', calories: 700, protein: 45 },
            { id: 'm15', name: 'Steak with Asparagus', type: 'Dinner', calories: 800, protein: 50 },
        ]
    },
    {
        day: 'Saturday',
        focus: 'Cardio / Fun',
        exercises: [],
        meals: [
            { id: 'm16', name: 'Avocado Toast with Egg', type: 'Breakfast', calories: 450, protein: 20 },
            { id: 'm17', name: 'Grilled Chicken Sandwich', type: 'Lunch', calories: 600, protein: 40 },
            { id: 'm18', name: 'Homemade Pizza', type: 'Dinner', calories: 900, protein: 35 },
        ]
    },
    {
        day: 'Sunday',
        focus: 'Rest & Prep',
        exercises: [],
        meals: [
            { id: 'm19', name: 'French Toast', type: 'Breakfast', calories: 600, protein: 15 },
            { id: 'm20', name: 'Pasta with Meat Sauce', type: 'Lunch', calories: 700, protein: 30 },
            { id: 'm21', name: 'Roast Chicken Dinner', type: 'Dinner', calories: 850, protein: 50 },
        ]
    },
];
