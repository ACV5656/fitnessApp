import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Circle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import RestTimer from '../components/RestTimer';

const Workouts: React.FC = () => {
    const { state, dispatch } = useStore();
    const [expandedId, setExpandedId] = React.useState<string | null>(null);
    const [showRestTimer, setShowRestTimer] = React.useState(false);


    const toggleExercise = (id: string, isCompleted: boolean) => {
        dispatch({ type: 'TOGGLE_WORKOUT', payload: id });
        if (!isCompleted) {
            // If we are marking it as done (was false, now will be true), show timer
            setShowRestTimer(true);
        }
    };


    const updateWeight = (id: string, weight: number) => {
        dispatch({ type: 'UPDATE_EXERCISE', payload: { id, weight } });
    };

    const getMaxWeight = (exerciseId: string) => {
        const logs = state.history.filter(log => log.exerciseId === exerciseId);
        if (logs.length === 0) return 0;
        return Math.max(...logs.map(log => log.weight));
    };

    const isPR = (exerciseId: string, currentWeight: number) => {
        const max = getMaxWeight(exerciseId);
        return currentWeight > max && max > 0;
    };

    const getLastWeight = (exerciseId: string) => {
        const logs = state.history.filter((log) => log.exerciseId === exerciseId);
        if (logs.length === 0) return null;
        return logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0].weight;
    };

    const todayIndex = new Date().getDay() - 1;
    const adjustedIndex = todayIndex < 0 ? 6 : todayIndex;
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const currentDay = days[adjustedIndex];
    const todaySchedule = state.weeklySchedule.find(d => d.day === currentDay);

    return (
        <div className="p-4 pb-20">
            <header className="mb-6 pt-4">
                <h1 className="text-3xl font-bold text-white">Workout Plan</h1>
                <p className="text-zinc-400">{currentDay} • {todaySchedule?.focus || 'Rest'}</p>
            </header>


            <div className="space-y-3">
                {state.completedWorkouts.map((ex) => (
                    <div
                        key={ex.id}
                        className={clsx(
                            "rounded-2xl p-4 border transition-all duration-300 relative overflow-hidden",
                            ex.completed
                                ? "bg-emerald-900/10 border-emerald-500/20"
                                : "bg-surface border-zinc-800"
                        )}
                    >
                        {/* Main Interaction Area */}

                        <div className="flex items-start gap-4">
                            <div
                                className={clsx("mt-1 transition-colors cursor-pointer", ex.completed ? "text-emerald-500" : "text-zinc-600 hover:text-primary")}
                                onClick={() => toggleExercise(ex.id, ex.completed)}
                            >
                                {ex.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                            </div>

                            <div className="flex-1">
                                <h3 className={clsx("font-semibold text-lg transition-colors", ex.completed ? "text-emerald-100 line-through opacity-70" : "text-zinc-100")}>
                                    {ex.name}
                                </h3>
                                <div className="flex items-center gap-4 mt-2">
                                    <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400 font-mono">
                                        {ex.sets} SETS
                                    </span>
                                    <span className="text-xs bg-zinc-800 px-2 py-1 rounded text-zinc-400 font-mono">
                                        {ex.reps} REPS
                                    </span>
                                    {getLastWeight(ex.id) !== null && (
                                        <span className="text-xs text-zinc-500 font-mono">
                                            LAST: {getLastWeight(ex.id)}kg
                                        </span>
                                    )}
                                    {isPR(ex.id, ex.weight || 0) && (
                                        <span className="flex items-center gap-1 text-xs text-amber-500 font-bold uppercase tracking-wider animate-pulse">
                                            🏆 New PR!
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-col items-end gap-2 pr-8" onClick={(e) => e.stopPropagation()}>
                                <div className="flex items-center gap-2 bg-zinc-900/80 rounded-lg p-1 pr-2 border border-zinc-700/50">
                                    <input
                                        type="number"
                                        value={ex.weight || ''}
                                        onChange={(e) => updateWeight(ex.id, parseFloat(e.target.value) || 0)}
                                        placeholder="0"
                                        className="w-12 bg-transparent text-right text-sm font-mono text-white outline-none focus:text-primary"
                                        onClick={(e) => e.stopPropagation()}
                                    />
                                    <span className="text-xs text-zinc-500 font-medium">KG</span>
                                </div>
                            </div>
                        </div>

                        <AnimatePresence>
                            {expandedId === ex.id && ex.imageUrl && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="pt-4 mt-4 border-t border-zinc-800/50">
                                        <div className="bg-zinc-950/50 rounded-xl p-4 flex flex-col items-center">
                                            <h4 className="text-xs font-medium text-zinc-500 mb-3 w-full uppercase tracking-wider">How to perform</h4>
                                            <img
                                                src={ex.imageUrl}
                                                alt={`How to do ${ex.name}`}
                                                className="w-full h-auto max-w-[200px] object-contain rounded-lg opacity-90"
                                            />
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setExpandedId(expandedId === ex.id ? null : ex.id);
                            }}
                            className="absolute top-4 right-4 text-zinc-600 hover:text-zinc-300 p-1"
                        >
                            <Info size={18} />
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-8 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800">
                <h4 className="text-zinc-400 text-sm font-medium mb-2">PRO TIP</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">
                    Remember to keep a neutral spine for the Box Squats. If you feel back pain, switch to the Dead Bug variation immediately.
                </p>
            </div>

            <RestTimer
                isOpen={showRestTimer}
                onClose={() => setShowRestTimer(false)}
                defaultDuration={90}
            />
        </div>
    );
};


export default Workouts;

