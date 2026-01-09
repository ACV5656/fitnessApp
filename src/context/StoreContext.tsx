import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { AppState, AppAction, Exercise } from '../types';
import { DEFAULT_EXERCISES, DEFAULT_SCHEDULE } from '../data/defaults';



const initialState: AppState = {
    dayMode: 'gym',
    waterIntake: 0,
    waterGoal: 3000,
    symptoms: [],
    completedWorkouts: DEFAULT_EXERCISES,

    history: [],
    weeklySchedule: DEFAULT_SCHEDULE,
    timerRunning: false,

    timerSeconds: 60,
};


const StoreContext = createContext<{
    state: AppState;
    dispatch: React.Dispatch<AppAction>;
} | undefined>(undefined);

function appReducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case 'TOGGLE_MODE':
            return { ...state, dayMode: action.payload };
        case 'ADD_WATER':
            return { ...state, waterIntake: Math.min(state.waterIntake + action.payload, state.waterGoal + 1000) };
        case 'RESET_WATER':
            return { ...state, waterIntake: 0 };
        case 'TOGGLE_SYMPTOM': {
            const newSymptoms = state.symptoms.includes(action.payload)
                ? state.symptoms.filter((s) => s !== action.payload)
                : [...state.symptoms, action.payload];
            return { ...state, symptoms: newSymptoms };
        }

        case 'TOGGLE_WORKOUT':
            return {
                ...state,
                completedWorkouts: state.completedWorkouts.map((ex) =>
                    ex.id === action.payload ? { ...ex, completed: !ex.completed } : ex
                ),
            };
        case 'SET_TIMER':
            return { ...state, timerRunning: action.payload };
        case 'UPDATE_EXERCISE':
            return {
                ...state,
                completedWorkouts: state.completedWorkouts.map((ex) =>
                    ex.id === action.payload.id ? { ...ex, weight: action.payload.weight } : ex
                ),
            };
        case 'ARCHIVE_AND_RESET': {
            // 1. Create logs for completed exercises
            const newLogs = state.completedWorkouts
                .filter((ex) => ex.completed)
                .map((ex) => ({
                    id: crypto.randomUUID(),
                    exerciseId: ex.id,
                    date: new Date().toISOString(),
                    weight: ex.weight || 0,
                    reps: ex.reps,
                    sets: ex.sets,
                }));

            // 2. Reset exercises (keeping weight for convenience)
            const resetExercises = state.completedWorkouts.map((ex) => ({
                ...ex,
                completed: false, // Reset completion status
            }));

            return {
                ...state,
                waterIntake: 0, // Reset water too
                completedWorkouts: resetExercises,
                history: [...state.history, ...newLogs],
            };
        }

        default:

            return state;
    }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(appReducer, initialState, (defaultState) => {
        const saved = localStorage.getItem('fitness-app-state');
        if (saved) {
            try {
                const parsedState = JSON.parse(saved);
                // Migration: Ensure all exercises have imageUrl by merging with defaults
                const mergedExercises = parsedState.completedWorkouts.map((ex: Exercise) => {
                    const defaultEx = DEFAULT_EXERCISES.find(d => d.id === ex.id);
                    return {
                        ...ex,
                        imageUrl: ex.imageUrl || defaultEx?.imageUrl
                    };
                });
                return {
                    ...parsedState,
                    completedWorkouts: mergedExercises,
                    weeklySchedule: parsedState.weeklySchedule || DEFAULT_SCHEDULE // Ensure schedule exists
                };

            } catch (e) {
                console.error("Failed to parse saved state", e);
                return defaultState;
            }
        }
        return defaultState;
    });


    useEffect(() => {
        localStorage.setItem('fitness-app-state', JSON.stringify(state));
    }, [state]);

    // Daily reset check (simple version: checks if date changed, but for now just manual reset or persistent)
    // Ideally we store "lastDate" and reset water/workouts if day changed.
    useEffect(() => {
        const lastDate = localStorage.getItem('fitness-last-date');
        const today = new Date().toDateString();
        if (lastDate !== today) {
            dispatch({ type: 'ARCHIVE_AND_RESET' });
            localStorage.setItem('fitness-last-date', today);
        }
    }, []);


    return (
        <StoreContext.Provider value={{ state, dispatch }}>
            {children}
        </StoreContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error('useStore must be used within a StoreProvider');
    return context;
};
