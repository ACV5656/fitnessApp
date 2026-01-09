import React, { useState, useEffect } from 'react';
import { X, Minimize2, Maximize2, Play, Pause, RotateCcw } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface RestTimerProps {
    isOpen: boolean;
    onClose: () => void;
    autoStart?: boolean;
    defaultDuration?: number;
}

const RestTimer: React.FC<RestTimerProps> = ({
    isOpen,
    onClose,
    autoStart = true,
    defaultDuration = 90
}) => {
    const [timeLeft, setTimeLeft] = useState(defaultDuration);
    const [isRunning, setIsRunning] = useState(autoStart);
    const [isMinimized, setIsMinimized] = useState(false);

    useEffect(() => {
        if (isOpen && autoStart) {
            setTimeLeft(defaultDuration);
            setIsRunning(true);
        }
    }, [isOpen, autoStart, defaultDuration]);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            setIsRunning(false);
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    const addTime = (seconds: number) => {
        setTimeLeft(prev => prev + seconds);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className={clsx(
                    "fixed right-4 z-50 transition-all duration-300",
                    isMinimized ? "bottom-24 w-auto" : "bottom-24 left-4 right-4"
                )}
            >
                <div className="bg-zinc-900/95 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden">
                    {/* Header */}
                    <div className="flex items-center justify-between p-3 border-b border-zinc-800/50 bg-zinc-950/30">
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-500 pl-1">Rest Timer</span>
                        <div className="flex items-center gap-1">
                            <button
                                onClick={() => setIsMinimized(!isMinimized)}
                                className="p-1.5 text-zinc-400 hover:text-white rounded-md hover:bg-zinc-800"
                            >
                                {isMinimized ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
                            </button>
                            <button
                                onClick={onClose}
                                className="p-1.5 text-zinc-400 hover:text-white rounded-md hover:bg-zinc-800"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    {!isMinimized && (
                        <div className="p-5 flex flex-col items-center">
                            <div className="text-5xl font-mono font-bold text-white mb-6 tabular-nums tracking-tight">
                                {formatTime(timeLeft)}
                            </div>

                            <div className="flex items-center gap-4 w-full justify-center mb-6">
                                <button
                                    onClick={() => setTimeLeft(defaultDuration)}
                                    className="p-3 rounded-full bg-zinc-800 text-zinc-400 hover:bg-zinc-700"
                                >
                                    <RotateCcw size={20} />
                                </button>
                                <button
                                    onClick={() => setIsRunning(!isRunning)}
                                    className={clsx(
                                        "p-4 rounded-full text-white shadow-lg transition-all active:scale-95",
                                        isRunning ? "bg-amber-600 hover:bg-amber-700" : "bg-primary hover:bg-primary-dark"
                                    )}
                                >
                                    {isRunning ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                                </button>
                                <div className="flex flex-col gap-2">
                                    <button
                                        onClick={() => addTime(30)}
                                        className="px-3 py-1.5 rounded-lg bg-zinc-800 text-xs font-medium text-zinc-300 hover:bg-zinc-700"
                                    >
                                        +30s
                                    </button>
                                    <button
                                        onClick={() => addTime(-10)}
                                        className="px-3 py-1.5 rounded-lg bg-zinc-800 text-xs font-medium text-zinc-300 hover:bg-zinc-700"
                                    >
                                        -10s
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Minimized View */}
                    {isMinimized && (
                        <div className="p-3 flex items-center gap-3">
                            <div className="text-xl font-mono font-bold text-white tabular-nums">
                                {formatTime(timeLeft)}
                            </div>
                            <button
                                onClick={() => setIsRunning(!isRunning)}
                                className={clsx(
                                    "p-2 rounded-full text-white",
                                    isRunning ? "bg-amber-600" : "bg-primary"
                                )}
                            >
                                {isRunning ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default RestTimer;
