import React from 'react';
import { useStore } from '../context/StoreContext';
import { Droplets, Plus, RotateCcw } from 'lucide-react';


const Hydration: React.FC = () => {
    const { state, dispatch } = useStore();
    const progress = Math.min((state.waterIntake / state.waterGoal) * 100, 100);

    const addWater = (amount: number) => {
        dispatch({ type: 'ADD_WATER', payload: amount });
    };

    return (
        <div className="p-6 h-full flex flex-col items-center">
            <header className="w-full mb-8">
                <h1 className="text-3xl font-bold text-white">Hydration</h1>
                <p className="text-zinc-400">Daily Goal: 3,000ml</p>
            </header>

            {/* Visual Circle */}
            <div className="relative w-64 h-64 mb-10 flex items-center justify-center">
                {/* Background Ring */}
                <div className="absolute inset-0 rounded-full border-8 border-zinc-800"></div>
                {/* Progress Ring (Simple approach using conic gradient or svg stroke) */}
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-zinc-800" />
                    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="8" fill="transparent"
                        className="text-blue-500 transition-all duration-1000 ease-out"
                        strokeDasharray={289}
                        strokeDashoffset={289 - (289 * progress) / 100}
                        strokeLinecap="round"
                    />
                </svg>

                <div className="absolute flex flex-col items-center">
                    <Droplets size={48} className="text-blue-500 mb-2" />
                    <span className="text-4xl font-bold text-white">{Math.round(progress)}%</span>
                    <span className="text-zinc-500 text-sm mt-1">{state.waterIntake}ml</span>
                </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-2 gap-4 w-full mb-8">
                <button
                    onClick={() => addWater(250)}
                    className="bg-surface border border-zinc-800 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all p-6 rounded-3xl flex flex-col items-center gap-3 group"
                >
                    <div className="bg-blue-500/20 p-3 rounded-full text-blue-400 group-hover:scale-110 transition-transform"><Plus size={24} /></div>
                    <span className="font-semibold">250ml</span>
                </button>
                <button
                    onClick={() => addWater(500)}
                    className="bg-surface border border-zinc-800 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all p-6 rounded-3xl flex flex-col items-center gap-3 group"
                >
                    <div className="bg-blue-500/20 p-3 rounded-full text-blue-400 group-hover:scale-110 transition-transform"><Plus size={24} /></div>
                    <span className="font-semibold">500ml</span>
                </button>
            </div>

            <button
                onClick={() => dispatch({ type: 'RESET_WATER' })}
                className="text-zinc-500 flex items-center gap-2 text-sm hover:text-red-400 transition-colors"
            >
                <RotateCcw size={14} /> Reset Today's Log
            </button>
        </div>
    );
};

export default Hydration;
