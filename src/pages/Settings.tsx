import React, { useRef } from 'react';
import { useStore } from '../context/StoreContext';
import { Download, Upload, Trash2, AlertTriangle } from 'lucide-react';



const Settings: React.FC = () => {
    const { state } = useStore();
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = () => {
        const dataStr = JSON.stringify(state, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);

        const exportFileDefaultName = `fitness-backup-${new Date().toISOString().slice(0, 10)}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const content = e.target?.result as string;
                const parsedState = JSON.parse(content);

                // Basic validation
                if (!parsedState.completedWorkouts || !Array.isArray(parsedState.completedWorkouts)) {
                    throw new Error("Invalid backup file");
                }

                // We need a specific action to replace the entire state.
                // For now, we can manually manipulate localStorage and reload, 
                // or add a REPLACE_STATE action. Let's do the reload method for simplicity/robustness.
                localStorage.setItem('fitness-app-state', JSON.stringify(parsedState));
                window.location.reload();

            } catch (err) {
                alert("Failed to import data. Invalid file format.");
                console.error(err);
            }
        };
        reader.readAsText(file);
    };

    const handleReset = () => {
        if (confirm("Are you sure you want to delete ALL data? This cannot be undone.")) {
            localStorage.removeItem('fitness-app-state');
            window.location.reload();
        }
    };

    return (
        <div className="p-4 pb-24 space-y-6">
            <header className="pt-4">
                <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
                <p className="text-zinc-400 text-sm">Manage your data and preferences</p>
            </header>

            <div className="space-y-4">
                <section className="bg-zinc-900/50 rounded-xl p-6 border border-zinc-800">
                    <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <Download size={20} className="text-primary" />
                        Data Management
                    </h2>

                    <div className="space-y-3">
                        <button
                            onClick={handleExport}
                            className="w-full flex items-center justify-between p-4 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors group"
                        >
                            <span className="text-zinc-200 font-medium">Export Data</span>
                            <Download size={18} className="text-zinc-500 group-hover:text-white" />
                        </button>

                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="w-full flex items-center justify-between p-4 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors group"
                        >
                            <div>
                                <span className="text-zinc-200 font-medium block text-left">Import Data</span>
                                <span className="text-xs text-zinc-500 block text-left">Restore from a backup JSON file</span>
                            </div>
                            <Upload size={18} className="text-zinc-500 group-hover:text-white" />
                        </button>
                        <input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImport}
                            accept=".json"
                            className="hidden"
                        />
                    </div>
                </section>

                <section className="bg-red-950/20 rounded-xl p-6 border border-red-900/30">
                    <h2 className="text-lg font-semibold text-red-500 mb-4 flex items-center gap-2">
                        <AlertTriangle size={20} />
                        Danger Zone
                    </h2>

                    <button
                        onClick={handleReset}
                        className="w-full flex items-center justify-between p-4 rounded-lg bg-red-900/20 hover:bg-red-900/40 text-red-400 hover:text-red-300 transition-colors border border-red-900/50"
                    >
                        <span className="font-medium">Reset Application</span>
                        <Trash2 size={18} />
                    </button>
                </section>
            </div>

            <div className="text-center text-xs text-zinc-600 mt-8">
                <p>Fitness Tracker v1.1.0</p>
            </div>
        </div>
    );
};

export default Settings;
