import { create } from 'zustand';

interface ExpenseVsGLReconStore {
  showExpenseVsGLTriggerReconDrawer: boolean;
  setShowExpenseVsGLTriggerReconDrawer: (va: boolean) => void;
}

export const useExpenseVsGLReconStore = create<ExpenseVsGLReconStore>((set) => ({
  showExpenseVsGLTriggerReconDrawer: false,
  setShowExpenseVsGLTriggerReconDrawer: (val) => set((state) => ({ showExpenseVsGLTriggerReconDrawer: val })),
  expenseVsGLReconStoreReset: () =>
    set((state) => ({
      showExpenseVsGLTriggerReconDrawer: false,
    })),
}));
