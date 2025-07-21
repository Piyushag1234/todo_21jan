import { create } from 'zustand';

interface GLvsSRReconStore {
  showGLvsSRTriggerReconDrawer: boolean;
  setShowGLvsSRTriggerReconDrawer: (va: boolean) => void;
}

export const useGLvsSRReconStore = create<GLvsSRReconStore>((set) => ({
  showGLvsSRTriggerReconDrawer: false,
  setShowGLvsSRTriggerReconDrawer: (val) => set((state) => ({ showGLvsSRTriggerReconDrawer: val })),
  glvsSRReconStoreReset: () =>
    set((state) => ({
      showGLvsSRTriggerReconDrawer: false,
    })),
}));
