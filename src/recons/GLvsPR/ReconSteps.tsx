// types
import { ReconStepConfigType } from '@cleartax/clear-recon-ui-core';

// components
import { ReconConfigStep } from '@cleartax/clear-recon-ui-core';
import { TriggerReconStep } from '@cleartax/clear-recon-ui-core';
import ImportGL from '../custom-steps/ImportGL';
import ImportPR from '../custom-steps/ImportPR';

export const GLvsPRSteps: ReconStepConfigType[] = [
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
    Component: ImportPR,
    footerButtonText: 'Next: Run Recon',
    isSkipButtonIncluded: true,
  },
  {
    Component: TriggerReconStep,
    footerButtonText: 'Run Recon',
  },
];
