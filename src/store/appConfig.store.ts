import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppConfigState {
  appScale: number;
  setAppScale: (scale: number) => void;
}

export const useAppConfigStore = create<AppConfigState>()(
  persist(
    (set) => ({
      appScale: 1, // Default scale is 1 (100%)
      setAppScale: (scale) => set({ appScale: scale }),
    }),
    {
      name: 'app-config-storage',
    }
  )
);
