import { create } from 'zustand';
import React from 'react';

export interface Accessory {
  buttonName?: string;
  Icon?: React.ReactNode;
  OnClick?: () => void;
  Size?: 'default' | 'sm' | 'lg' | 'icon';
  ClassName?: string;
}

interface PageState {
  title: string;
  subtitle: string;
  rightAccessory?: Accessory[];
  setPageDetails: (title: string, subtitle?: string, rightAccessory?: Accessory[]) => void;
}

export const usePageStore = create<PageState>((set) => ({
  title: '',
  subtitle: '',
  rightAccessory: [],
  setPageDetails: (title, subtitle = '', rightAccessory = []) => set({ title, subtitle, rightAccessory }),
}));
