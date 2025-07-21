import { create } from 'zustand';

interface RevGlVsSrReconStore {
  showRevGlVsSrTriggerReconDrawer: boolean;
  setShowRevGlVsSrTriggerReconDrawer: (va: boolean) => void;
}

export const useRevGlVsSrReconStore = create<RevGlVsSrReconStore>((set) => ({
  showRevGlVsSrTriggerReconDrawer: false,
  setShowRevGlVsSrTriggerReconDrawer: (val) => set((state) => ({ showRevGlVsSrTriggerReconDrawer: val })),
  revGlVsSrReconStoreReset: () =>
    set((state) => ({
      showRevGlVsSrTriggerReconDrawer: false,
    })),
}));
