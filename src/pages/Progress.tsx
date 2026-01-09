import React, { useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { Calendar, TrendingUp } from 'lucide-react';
import clsx from 'clsx';
import type { WorkoutLog } from '../types';


const Progress: React.FC = () => {
    const { state } = useStore();

    const groupedHistory = useMemo(() => {
        const groups: Record<string, WorkoutLog[]> = {};

        // Sort history by date descending first
        const sortedHistory = [...state.history].sort((a, b) =>
            new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        sortedHistory.forEach(log => {
            const date = new Date(log.date).toLocaleDateString(undefined, {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            if (!groups[date]) {
                groups[date] = [];
            }
            groups[date].push(log);
        });

        return groups;
    }, [state.history]);

    const getExerciseName = (exerciseId: string) => {
        // Find name from current workouts or history if we had a separate exercise DB
        // For now, look in completedWorkouts as reference
        const ex = state.completedWorkouts.find(e => e.id === exerciseId);
        return ex ? ex.name : 'Unknown Exercise';
    };

    if (state.history.length === 0) {
        return (
            <div className="p-8 flex flex-col items-center justify-center h-full text-center pb-24">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-6 text-zinc-600">
                    <TrendingUp size={32} />
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">No History Yet</h2>
                <p className="text-zinc-400">
                    Complete your first workout to start tracking your progress here.
                </p>
            </div>
        );
    }

    return (
        <div className="p-4 pb-20">
            <header className="mb-6 pt-4">
                <h1 className="text-3xl font-bold text-white">Progress</h1>
                <p className="text-zinc-400">Your Journey</p>
            </header>

            <div className="space-y-6">
                {Object.entries(groupedHistory).map(([date, logs]) => (
                    <div key={date} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="flex items-center gap-2 mb-3">
                            <Calendar size={16} className="text-primary" />
                            <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">{date}</h3>
                        </div>

                        <div className="bg-zinc-900/50 rounded-2xl p-1 border border-zinc-800/50">
                            {logs.map((log, index) => (
                                <div
                                    key={log.id}
                                    className={clsx(
                                        "p-4 flex items-center justify-between",
                                        index !== logs.length - 1 && "border-b border-zinc-800/50"
                                    )}
                                >
                                    <div>
                                        <h4 className="font-medium text-zinc-200">{getExerciseName(log.exerciseId)}</h4>
                                        <div className="flex gap-3 mt-1 text-xs text-zinc-500 font-mono">
                                            <span>{log.sets} SETS</span>
                                            <span>{log.reps} REPS</span>
                                        </div>
                                    </div>

                                    <div className="text-right">
                                        <div className="text-xl font-bold text-white">
                                            {log.weight} <span className="text-xs font-normal text-zinc-500">KG</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Progress;
