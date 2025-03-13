import { ReconStepConfigType, TriggerReconStep } from '@cleartax/clear-recon-ui-core';
import { useState } from 'react';
import ImportGL from '../custom-steps/ImportGL';
import { ReconConfigStep } from '../custom-steps/ReconConfigStep';

export const useGLvsTDPSteps = (): { steps: ReconStepConfigType[] } => {
  const [isGLImported, setGLImported] = useState<boolean>(false);

  const handleImportGL = () => setGLImported(!isGLImported);

  const GLvsTDPSteps: ReconStepConfigType[] = [
    {
      Component: ReconConfigStep,
      footerButtonText: 'Next: Import General Ledger',
    },
    {
      Component: ImportGL,
      footerButtonText: 'Import General Ledger',
      isSkipButtonIncluded: true,
      onAction: handleImportGL,
      state: isGLImported,
    },
    {
      Component: TriggerReconStep,
      footerButtonText: 'Run Recon',
    },
  ];

  return { steps: GLvsTDPSteps };
};
