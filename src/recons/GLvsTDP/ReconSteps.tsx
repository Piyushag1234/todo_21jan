import {
  ReconConfigStep,
  ReconStepConfigType,
  TriggerReconStep,
  UseRunReconReturnType,
} from '@cleartax/clear-recon-ui-core';
import React, { useState, useCallback } from 'react';
import ImportGL from '../custom-steps/ImportGL';
import { getReconConfigUpdatedProps } from '../reconUtils/reconConfigUtils';

export const useGLvsTDPSteps = (): { steps: ReconStepConfigType[] } => {
  const [isGLImported, setGLImported] = useState<boolean>(false);

  const handleImportGL = useCallback(() => {
    setGLImported(!isGLImported); // Ensuring compatibility with the generic type
  }, [isGLImported]);

  const GLvsTDPSteps: ReconStepConfigType[] = [
    {
      Component: (props: UseRunReconReturnType) => {
        const updatedProps = getReconConfigUpdatedProps(props);
        return <ReconConfigStep {...updatedProps} />;
      },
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
