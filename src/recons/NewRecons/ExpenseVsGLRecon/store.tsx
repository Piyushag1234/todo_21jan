import { create } from 'zustand';

interface ExpenseGLVsPRReconStore {
  showExpenseGLVsPRTriggerReconDrawer: boolean;
  setShowExpenseGLVsPRTriggerReconDrawer: (va: boolean) => void;
}

export const useExpenseGLVsPRReconStore = create<ExpenseGLVsPRReconStore>((set) => ({
  showExpenseGLVsPRTriggerReconDrawer: false,
  setShowExpenseGLVsPRTriggerReconDrawer: (val) => set((state) => ({ showExpenseGLVsPRTriggerReconDrawer: val })),
  expenseGLVsPRReconStoreReset: () =>
    set((state) => ({
      showExpenseGLVsPRTriggerReconDrawer: false,
    })),
}));
