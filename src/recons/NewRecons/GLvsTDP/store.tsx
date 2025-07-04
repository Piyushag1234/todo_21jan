import { create } from 'zustand';

interface GLvsTDPReconStore {
  showGLvsTDPTriggerReconDrawer: boolean;
  setShowGLvsTDPTriggerReconDrawer: (va: boolean) => void;
}

export const useGLvsTDPReconStore = create<GLvsTDPReconStore>((set) => ({
  showGLvsTDPTriggerReconDrawer: false,
  setShowGLvsTDPTriggerReconDrawer: (val) => set((state) => ({ showGLvsTDPTriggerReconDrawer: val })),
  glvsTDPReconStoreReset: () =>
    set((state) => ({
      showGLvsTDPTriggerReconDrawer: false,
    })),
}));
