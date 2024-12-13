// components
import ImportGL from '../custom-steps/ImportGL';
import ImportSR from '../custom-steps/ImportSR';
import { ReconStepConfigType, ReconConfigStep, TriggerReconStep } from '@cleartax/clear-recon-ui-core';

export const GLvsSRSteps: ReconStepConfigType[] = [
  {
    Component: ReconConfigStep,
    footerButtonText: 'Next: Import General Ledger',
  },
  {
    Component: ImportGL,
    footerButtonText: 'Next: Import Sales Register',
    isSkipButtonIncluded: true,
  },
  {
    Component: ImportSR,
    footerButtonText: 'Next: Run Recon',
    isSkipButtonIncluded: true,
  },
  {
    Component: TriggerReconStep,
    footerButtonText: 'Run Recon',
  },
];
