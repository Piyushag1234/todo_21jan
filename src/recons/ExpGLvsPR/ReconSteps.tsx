// types
import { ReconStepConfigType } from '@cleartax/clear-recon-ui-core';

// components
import ImportGL from '../custom-steps/ImportGL';
import { ReconConfigStep } from '@cleartax/clear-recon-ui-core';
import { TriggerReconStep } from '@cleartax/clear-recon-ui-core';
import ImportPRorSR from '../custom-steps/ImportPRorSR';

export const ExpGLvsPRSteps: ReconStepConfigType[] = [
  {
    Component: ReconConfigStep,
    footerButtonText: 'Next: Import General Ledger',
  },
  {
    Component: ImportGL,
    footerButtonText: 'Next: Import Purchase Register',
    isSkipButtonIncluded: true,
  },
  {
    Component: ImportPRorSR,
    footerButtonText: 'Next: Run Recon',
    isSkipButtonIncluded: true,
  },
  {
    Component: TriggerReconStep,
    footerButtonText: 'Run Recon',
  },
];
