// components
import { ReconConfigStep, ReconStepConfigType, TriggerReconStep } from '@cleartax/clear-recon-ui-core';
import ImportGL from '../custom-steps/ImportGL';
import ImportPRorSR from '../custom-steps/ImportPRorSR';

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
    Component: ImportPRorSR,
    footerButtonText: 'Next: Run Recon',
    isSkipButtonIncluded: true,
  },
  {
    Component: TriggerReconStep,
    footerButtonText: 'Run Recon',
  },
];
