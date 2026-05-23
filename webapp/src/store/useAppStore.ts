import { create } from 'zustand';

export type AppView = 'admin' | 'client';

interface AppState {
    currentView: AppView;
    setCurrentView: (view: AppView) => void;
    // Mock data states can be added here
}

export const useAppStore = create<AppState>((set) => ({
    currentView: 'admin',
    setCurrentView: (view) => set({ currentView: view }),
}));
