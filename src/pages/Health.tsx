import React from 'react';
import { useStore } from '../context/StoreContext';
import { Activity, AlertTriangle, Pill } from 'lucide-react';
import clsx from 'clsx';
import type { Symptom } from '../types';

const Health: React.FC = () => {
    const { state, dispatch } = useStore();

    // Derived state for grocery list based on context
    const groceryList = [
        "Al Ain Lactose-Free Milk",
        "Quaker Whole Oats",
        "Bananas (Gym Days)",
        "Blueberries (Rest Days)",
        "Nescafe Gold Intensity 7",
        "Solgar Calcium Mag Zinc",
        "Vitamin D3 (5000 IU)",
        "Micronized Creatine"
    ];

    const hasBackPain = state.symptoms.includes('back_pain');
    const hasIBS = state.symptoms.includes('ibs_flare');

    const toggleSymptom = (symptom: Symptom) => {
        dispatch({ type: 'TOGGLE_SYMPTOM', payload: symptom });
    };

    return (
        <div className="p-4 space-y-6">
            <header className="pt-4">
                <h1 className="text-3xl font-bold text-white">Health & Setup</h1>
            </header>

            {/* Symptom Logger */}
            <div className="bg-surface border border-zinc-800 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-red-500/10 rounded-lg text-red-500"><Activity size={20} /></div>
                    <h3 className="font-semibold text-lg">Symptom Check-in</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => toggleSymptom('back_pain')}
                        className={clsx(
                            "p-4 rounded-xl border text-sm font-semibold transition-all flex flex-col items-center gap-2",
                            hasBackPain ? "bg-red-500 text-white border-red-600 shadow-lg shadow-red-900/20" : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:bg-zinc-800"
                        )}
                    >
                        <AlertTriangle size={24} />
                        Back Pain
                    </button>
                    <button
                        onClick={() => toggleSymptom('ibs_flare')}
                        className={clsx(
                            "p-4 rounded-xl border text-sm font-semibold transition-all flex flex-col items-center gap-2",
                            hasIBS ? "bg-orange-500 text-white border-orange-600 shadow-lg shadow-orange-900/20" : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:bg-zinc-800"
                        )}
                    >
                        <AlertTriangle size={24} />
                        IBS Flare
                    </button>
                </div>

                {(hasBackPain || hasIBS) && (
                    <div className="mt-4 p-4 bg-red-900/20 border border-red-900/50 rounded-xl">
                        <p className="text-red-300 text-sm font-medium">
                            ⚠️ Recommendation: Switch to light walking today. Avoid heavy loading or high impact movements.
                        </p>
                    </div>
                )}
            </div>

            {/* Supplements */}
            <div className="bg-surface border border-zinc-800 rounded-3xl p-6">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400"><Pill size={20} /></div>
                    <h3 className="font-semibold text-lg">Daily Protocol</h3>
                </div>
                <div className="space-y-4">
                    <div>
                        <span className="text-xs font-bold text-zinc-500 tracking-wider">MORNING</span>
                        <div className="mt-2 space-y-2">
                            <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl">
                                <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                                <span className="text-sm">Vitamin D3 (5000 IU)</span>
                            </div>
                            <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl">
                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                <span className="text-sm">Creatine (3g)</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-zinc-500 tracking-wider">NIGHT</span>
                        <div className="mt-2">
                            <div className="flex items-center gap-3 p-3 bg-zinc-900/50 rounded-xl">
                                <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                                <span className="text-sm">Solgar Magnesium & Zinc</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grocery List */}
            <div className="bg-surface border border-zinc-800 rounded-3xl p-6">
                <h3 className="font-semibold text-lg mb-4">Shopping List Generator</h3>
                <ul className="list-disc list-inside space-y-2 text-zinc-400 text-sm marker:text-zinc-600">
                    {groceryList.map((item, i) => (
                        <li key={i}>{item}</li>
                    ))}
                </ul>
                <button className="w-full mt-4 py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-medium text-sm transition-colors">
                    Copy to Clipboard
                </button>
            </div>
        </div>
    );
};

export default Health;
