import { ReconStepConfigType, TriggerReconStep } from '@cleartax/clear-recon-ui-core';
import { useState, useCallback } from 'react';
import ImportGL from '../custom-steps/ImportGL';
import { ReconConfigStep } from '../custom-steps/ReconConfigStep';

export const useGLvsTDPSteps = (): { steps: ReconStepConfigType[] } => {
  const [isGLImported, setGLImported] = useState<boolean>(false);

  const handleImportGL = useCallback(() => {
    setGLImported(!isGLImported); // Ensuring compatibility with the generic type
  }, [isGLImported]);

  const GLvsTDPSteps: ReconStepConfigType[] = [
    {
      Component: ReconConfigStep,
      footerButtonText: 'Next: Import General Ledger',
    },
    {
      Component: ImportGL,
      footerButtonText: 'Next: Run Recon',
      // isSkipButtonIncluded: true,
      // onAction: handleImportGL,
      // state: isGLImported,
    },
    {
      Component: TriggerReconStep,
      footerButtonText: 'Run Recon',
    },
  ];

  return { steps: GLvsTDPSteps };
};
