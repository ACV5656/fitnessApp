import React from 'react';
import { useStore } from '../context/StoreContext';
import { Dumbbell, Utensils, Droplets } from 'lucide-react';
import clsx from 'clsx';

const Dashboard: React.FC = () => {
    const { state, dispatch } = useStore();

    const isGymDay = state.dayMode === 'gym';
    const progress = Math.min((state.waterIntake / state.waterGoal) * 100, 100);

    const toggleMode = (mode: 'gym' | 'rest') => {
        dispatch({ type: 'TOGGLE_MODE', payload: mode });
    };

    return (
        <div className="p-4 space-y-6">
            <header className="pt-4">
                <h1 className="text-3xl font-bold text-white">Hello, Allan</h1>
                <p className="text-zinc-400 text-sm">Let's crush your goals today.</p>
            </header>

            {/* Mode Toggle */}
            <div className="bg-surface rounded-2xl p-2 flex border border-zinc-800">
                <button
                    onClick={() => toggleMode('gym')}
                    className={clsx("flex-1 py-3 rounded-xl text-sm font-semibold transition-all", isGymDay ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-zinc-500 hover:text-zinc-300")}
                >
                    💪 Gym Day
                </button>
                <button
                    onClick={() => toggleMode('rest')}
                    className={clsx("flex-1 py-3 rounded-xl text-sm font-semibold transition-all", !isGymDay ? "bg-secondary text-white shadow-lg shadow-secondary/20" : "text-zinc-500 hover:text-zinc-300")}
                >
                    🚶 Rest Day
                </button>
            </div>

            {/* Hydration Widget */}
            <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 border border-blue-500/10 rounded-3xl p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10"><Droplets size={100} /></div>
                <div className="flex justify-between items-end mb-4 relative z-10">
                    <div>
                        <h3 className="text-blue-200 font-medium text-sm mb-1">Hydration</h3>
                        <p className="text-2xl font-bold text-white">{state.waterIntake} <span className="text-sm font-normal text-blue-300">/ {state.waterGoal}ml</span></p>
                    </div>
                    <span className="text-blue-300 font-bold text-xl">{Math.round(progress)}%</span>
                </div>
                <div className="h-3 bg-blue-950 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
            </div>

            {/* Nutrition Card */}
            <div className="bg-surface border border-zinc-800 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-purple-500/10 rounded-lg text-primary"><Utensils size={20} /></div>
                    <h3 className="font-semibold text-lg">Breakfast Plan</h3>
                </div>
                <div className="bg-background rounded-2xl p-4 border border-zinc-800">
                    <p className="text-zinc-400 text-xs mb-2">THE BASE</p>
                    <p className="text-white font-medium mb-4">40g Quaker Oats + Lactose-Free Milk</p>
                    <div className="h-px bg-zinc-800 w-full mb-4"></div>
                    <p className="text-zinc-400 text-xs mb-2">{isGymDay ? "GYM DAY BOOST" : "REST DAY TOPPING"}</p>
                    <div className="flex items-center gap-2">
                        <span className="text-xl">{isGymDay ? "🍌" : "🫐"}</span>
                        <p className={clsx("font-medium", isGymDay ? "text-yellow-400" : "text-blue-400")}>
                            {isGymDay ? "1/2 Banana (Pre-cook)" : "Blueberries (Post-cook)"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Today's Workout Preview */}
            {isGymDay && (
                <div className="bg-surface border border-zinc-800 rounded-3xl p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-emerald-500/10 rounded-lg text-secondary"><Dumbbell size={20} /></div>
                            <h3 className="font-semibold text-lg">Today's Workout</h3>
                        </div>
                        <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400">3 Exercises</span>
                    </div>
                    <div className="space-y-3">
                        {state.completedWorkouts.slice(0, 3).map((ex) => (
                            <div key={ex.id} className="flex items-center justify-between text-sm">
                                <span className={clsx("text-zinc-300", ex.completed && "line-through text-zinc-600")}>{ex.name}</span>
                                <span className="text-zinc-500 text-xs">{ex.sets} x {ex.reps}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
