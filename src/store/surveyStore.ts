import { create } from 'zustand';

interface SurveyState {
  name: string;
  food: string[];
  liquor: { name: string; quantity: number }[];
  isEditing: boolean;

  setName: (name: string) => void;
  setFood: (food: string[]) => void;
  setLiquor: (liquor: { name: string; quantity: number }[]) => void;
  setIsEditing: (isEditing: boolean) => void;

  reset: () => void;
}

export const useSurveyStore = create<SurveyState>((set) => ({
  name: '',
  food: [],
  liquor: [],
  isEditing: false,

  setName: (name) => set({ name }),
  setFood: (food) => set({ food }),
  setLiquor: (liquor) => set({ liquor }),
  setIsEditing: (isEditing) => set({ isEditing }),

  reset: () =>
    set({
      name: '',
      food: [],
      liquor: [],
      isEditing: false,
    }),
}));