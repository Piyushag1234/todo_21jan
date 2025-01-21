import {
  CurrentMatchingInfoMatchTypeEnum,
  ReconConfigStep,
  ReconStepConfigType,
  TriggerReconStep,
  useQueryManager,
  UseRunReconReturnType,
} from '@cleartax/clear-recon-ui-core';
import React, { useCallback, useState } from 'react';

import ImportGL from '../custom-steps/ImportGL';
import ImportPRorSR from '../custom-steps/ImportPRorSR';
import { getReconConfigUpdatedProps } from '../reconUtils/reconConfigUtils';

export const useReconSteps = (): { steps: ReconStepConfigType[] } => {
  const [isGLImported, setGLImported] = useState<boolean>(false);
  const [isPRorSRImported, setPRorSRImported] = useState<boolean>(false);

  const { query } = useQueryManager();
  const reconType = query?.reconType as CurrentMatchingInfoMatchTypeEnum;

  const isPurchaseType =
    reconType === CurrentMatchingInfoMatchTypeEnum.IndExpGlVsPr ||
    reconType === CurrentMatchingInfoMatchTypeEnum.IndGlVsPr;

  const handleImportGL = useCallback(() => {
    setGLImported(!isGLImported); // Ensuring compatibility with the generic type
  }, [isGLImported]);

  const handleImportPRorSR = useCallback(() => {
    setPRorSRImported(!isPRorSRImported); // Ensuring compatibility with the generic type
  }, [isPRorSRImported]);

  const ReconSteps: ReconStepConfigType[] = [
    {
      Component: (props: UseRunReconReturnType) => {
        const updatedProps = getReconConfigUpdatedProps(props, isPurchaseType);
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
      Component: ImportPRorSR,
      footerButtonText: isPurchaseType ? 'Import Purchase Register' : 'Import Sales Register',
      isSkipButtonIncluded: true,
      onAction: handleImportPRorSR,
      state: isPRorSRImported,
    },
    {
      Component: TriggerReconStep,
      footerButtonText: 'Run Recon',
    },
  ];

  return { steps: ReconSteps };
};
