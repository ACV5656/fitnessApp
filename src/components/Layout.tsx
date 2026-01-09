import React from 'react';
import { Dumbbell, Droplets, HeartPulse, TrendingUp, CalendarDays, Settings } from 'lucide-react';

import clsx from 'clsx';


type LayoutProps = {
    children: React.ReactNode;
    currentPage: string;
    onNavigate: (page: string) => void;
};

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate }) => {
    const navItems = [
        { id: 'health', icon: HeartPulse, label: 'Health' },
        { id: 'workouts', icon: Dumbbell, label: 'Gym' },
        { id: 'schedule', icon: CalendarDays, label: 'Plan' },
        { id: 'hydration', icon: Droplets, label: 'Water' },
        { id: 'progress', icon: TrendingUp, label: 'Trends' },
        { id: 'settings', icon: Settings, label: 'Config' },
    ];



    return (
        <div className="flex flex-col h-[100dvh] bg-background text-zinc-100 font-sans max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-zinc-800">

            {/* Dynamic Header based on page could go here, or handled in pages */}

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto overflow-x-hidden pb-24 scrollbar-hide">
                {children}
            </main>

            {/* Bottom Navigation */}
            <nav className="absolute bottom-0 w-full bg-surface/95 backdrop-blur-md border-t border-zinc-800 pb-safe pt-2 px-2 z-50">
                <div className="flex justify-around items-center h-16">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => onNavigate(item.id)}
                                className={clsx(
                                    "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-200 active:scale-95",
                                    isActive ? "text-primary" : "text-zinc-500 hover:text-zinc-300"
                                )}
                            >
                                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                                <span className="text-[10px] font-medium">{item.label}</span>
                            </button>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
};

export default Layout;
