import {
  CurrentMatchingInfoMatchTypeEnum,
  ReconStepConfigType,
  TriggerReconStep,
  useQueryManager,
} from '@cleartax/clear-recon-ui-core';
import { useState } from 'react';

import ImportGL from '../custom-steps/ImportGL';
import ImportPRorSR from '../custom-steps/ImportPRorSR';
import { ReconConfigStep } from '../custom-steps/ReconConfigStep';

export const useReconSteps = (): { steps: ReconStepConfigType[] } => {
  const [isGLImported, setGLImported] = useState<boolean>(false);
  const [isPRorSRImported, setPRorSRImported] = useState<boolean>(false);

  const { query } = useQueryManager();
  const reconType = query?.reconType as CurrentMatchingInfoMatchTypeEnum;

  const isPurchaseType =
    reconType === CurrentMatchingInfoMatchTypeEnum.IndExpGlVsPr ||
    reconType === CurrentMatchingInfoMatchTypeEnum.IndGlVsPr;

  const handleImportGL = () => setGLImported(!isGLImported);

  const handleImportPRorSR = () => setPRorSRImported(!isPRorSRImported);

  const ReconSteps: ReconStepConfigType[] = [
    {
      Component: ReconConfigStep,
      footerButtonText: 'Next: Import General Ledger',
    },
    {
      Component: ImportGL,
      footerButtonText: `Import General Ledger`,
      isSkipButtonIncluded: true,
      onAction: handleImportGL,
      state: isGLImported,
    },
    {
      Component: ImportPRorSR,
      footerButtonText: `Import ${isPurchaseType ? 'Purchase Register' : 'Sales Register'}`,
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
