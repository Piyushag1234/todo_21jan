// components
import { ReconStepConfigType } from '@cleartax/clear-recon-ui-core';
import ImportGL from '../custom-steps/ImportGL';
import { ReconConfigStep, TriggerReconStep } from '@cleartax/clear-recon-ui-core';

export const GLvsTDPSteps: ReconStepConfigType[] = [
  {
    Component: ReconConfigStep,
    footerButtonText: 'Next: Import General Ledger',
  },
  {
    Component: ImportGL,
    footerButtonText: 'Next: Run Recon',
    isSkipButtonIncluded: true,
  },
  {
    Component: TriggerReconStep,
    footerButtonText: 'Run Recon',
  },
];
