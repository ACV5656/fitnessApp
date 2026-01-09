export type DayMode = 'gym' | 'rest';

export type Exercise = {
    id: string;
    name: string;
    sets: number;
    reps: string;
    completed: boolean;
    weight?: number;
    imageUrl?: string;
};


export type Meal = {
    id: string;
    name: string;
    type: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
    calories: number;
    protein: number;
};

export type DaySchedule = {
    day: string;
    focus: string;
    exercises: string[]; // IDs of exercises
    meals: Meal[];
};

export type WeeklySchedule = DaySchedule[];

export type Symptom = 'back_pain' | 'ibs_flare';

export type WorkoutLog = {
    id: string; // unique log id
    exerciseId: string;
    date: string; // ISO date string
    weight: number;
    reps: string;
    sets: number;
};

export type AppState = {
    dayMode: DayMode;
    waterIntake: number; // ml
    waterGoal: number; // 3000ml
    symptoms: Symptom[];
    completedWorkouts: Exercise[];
    history: WorkoutLog[];
    weeklySchedule: WeeklySchedule;
    timerRunning: boolean;

    timerSeconds: number;
};


export type AppAction =
    | { type: 'TOGGLE_MODE'; payload: DayMode }
    | { type: 'ADD_WATER'; payload: number }
    | { type: 'RESET_WATER' }
    | { type: 'TOGGLE_SYMPTOM'; payload: Symptom }
    | { type: 'TOGGLE_WORKOUT'; payload: string } // exercise id
    | { type: 'UPDATE_EXERCISE'; payload: { id: string; weight: number } }
    | { type: 'ARCHIVE_AND_RESET' }
    | { type: 'SET_TIMER'; payload: boolean };

