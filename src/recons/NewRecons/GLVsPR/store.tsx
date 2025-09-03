import { create } from 'zustand';

interface GLVsPRReconStore {
  showGLVsPRTriggerReconDrawer: boolean;
  setShowGLVsPRTriggerReconDrawer: (va: boolean) => void;
  setEnableIngestionErrorReport: (val: boolean) => void;
  enableIngestionErrorReport: boolean;
}

export const useGLVsPRReconStore = create<GLVsPRReconStore>((set) => ({
  showGLVsPRTriggerReconDrawer: false,
  setShowGLVsPRTriggerReconDrawer: (val) => set((state) => ({ showGLVsPRTriggerReconDrawer: val })),
  setEnableIngestionErrorReport: (val) => set((state) => ({ enableIngestionErrorReport: val })),
  enableIngestionErrorReport: false,
  glVsPRReconStoreReset: () =>
    set((state) => ({
      showGLVsPRTriggerReconDrawer: false,
    })),
}));
