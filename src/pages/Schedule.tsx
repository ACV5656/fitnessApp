import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Calendar, Utensils, Dumbbell } from 'lucide-react';

import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

const Schedule: React.FC = () => {
    const { state } = useStore();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // Default to today or Monday
    const todayIndex = new Date().getDay() - 1; // 0 is Sunday in JS, but 0 is Monday in our array
    const adjustedIndex = todayIndex < 0 ? 6 : todayIndex; // Fix Sunday

    const [selectedDay, setSelectedDay] = useState(days[adjustedIndex] || 'Monday');

    const currentSchedule = state.weeklySchedule.find(d => d.day === selectedDay);

    return (
        <div className="p-4 pb-24 space-y-6">
            <header className="pt-4">
                <h1 className="text-3xl font-bold text-white mb-1">Weekly Plan</h1>
                <p className="text-zinc-400 text-sm">Organize your training and nutrition</p>
            </header>

            {/* Calendar Strip */}
            <div className="flex justify-between items-center bg-zinc-900/50 p-2 rounded-xl border border-zinc-800 overflow-x-auto">
                {days.map((day) => {
                    const isSelected = selectedDay === day;
                    const daySch = state.weeklySchedule.find(d => d.day === day);
                    const isRest = daySch?.focus.includes('Rest');

                    return (
                        <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={clsx(
                                "flex flex-col items-center justify-center w-12 h-16 rounded-lg transition-all min-w-[3rem]",
                                isSelected
                                    ? "bg-primary text-zinc-950 font-bold shadow-lg shadow-primary/20 scale-105"
                                    : "text-zinc-500 hover:bg-zinc-800"
                            )}
                        >
                            <span className="text-[10px] uppercase tracking-wider mb-1 opacity-80">{day.substring(0, 3)}</span>
                            <div className={clsx(
                                "w-1.5 h-1.5 rounded-full mb-1",
                                isRest ? "bg-emerald-500/50" : "bg-orange-500/50"
                            )} />
                        </button>
                    );
                })}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={selectedDay}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-6"
                >
                    {/* Focus Card */}
                    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 rounded-2xl p-6 border border-zinc-800 shadow-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-primary/10 rounded-lg text-primary">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">{selectedDay}</h2>
                                <p className="text-primary font-medium">{currentSchedule?.focus}</p>
                            </div>
                        </div>
                    </div>

                    {/* Workout Section */}
                    <div className="space-y-3">
                        <h3 className="text-zinc-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                            <Dumbbell size={16} /> Workout
                        </h3>
                        {currentSchedule?.exercises.length === 0 ? (
                            <div className="bg-zinc-900/30 rounded-xl p-6 text-center border border-zinc-800/50 border-dashed">
                                <p className="text-zinc-500 italic">Rest day! Time to recover.</p>
                            </div>
                        ) : (
                            <div className="bg-surface rounded-xl border border-zinc-800 overflow-hidden">
                                {currentSchedule?.exercises.map((exId, idx) => {
                                    const ex = state.completedWorkouts.find(e => e.id === exId);
                                    if (!ex) return null;
                                    return (
                                        <div key={exId} className={clsx(
                                            "p-4 flex items-center justify-between",
                                            idx !== 0 && "border-t border-zinc-800/50"
                                        )}>
                                            <span className="text-zinc-200 font-medium">{ex.name}</span>
                                            <span className="text-xs text-zinc-500 bg-zinc-900 px-2 py-1 rounded font-mono">
                                                {ex.sets} x {ex.reps}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Meals Section */}
                    <div className="space-y-3">
                        <h3 className="text-zinc-400 text-sm font-semibold uppercase tracking-wider flex items-center gap-2">
                            <Utensils size={16} /> Meal Plan
                        </h3>
                        <div className="grid gap-3">
                            {currentSchedule?.meals.map((meal) => (
                                <div key={meal.id} className="bg-surface rounded-xl p-4 border border-zinc-800 flex items-start gap-4">
                                    <div className={clsx(
                                        "w-1 h-full absolute left-0 top-0 bottom-0 rounded-l-xl",
                                        meal.type === 'Breakfast' ? "bg-amber-400" :
                                            meal.type === 'Lunch' ? "bg-emerald-400" :
                                                meal.type === 'Dinner' ? "bg-indigo-400" : "bg-pink-400"
                                    )} />
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-1">
                                            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">{meal.type}</span>
                                            <span className="text-xs font-mono text-zinc-400">{meal.calories} kcal</span>
                                        </div>
                                        <h4 className="text-zinc-200 font-medium">{meal.name}</h4>
                                        <div className="mt-2 flex items-center gap-2">
                                            <span className="text-xs text-emerald-400/80 bg-emerald-950/30 px-2 py-0.5 rounded">
                                                {meal.protein}g Protein
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};

export default Schedule;
