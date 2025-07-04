import { create } from 'zustand';

interface GLVsPRReconStore {
  showGLVsPRTriggerReconDrawer: boolean;
  setShowGLVsPRTriggerReconDrawer: (va: boolean) => void;
}

export const useGLVsPRReconStore = create<GLVsPRReconStore>((set) => ({
  showGLVsPRTriggerReconDrawer: false,
  setShowGLVsPRTriggerReconDrawer: (val) => set((state) => ({ showGLVsPRTriggerReconDrawer: val })),
  glVsPRReconStoreReset: () =>
    set((state) => ({
      showGLVsPRTriggerReconDrawer: false,
    })),
}));
