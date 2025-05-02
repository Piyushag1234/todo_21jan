export const STEP_CONFIGS = {
  min: 1,
  max: 3,
  stepDetails: [
    {
      label: 'Input Connection Details',
      description: 'Provide erp and environment information',
      name: 'input-connection',
      dataTestId: 'input-connection-step',
    },
    {
      label: 'Set-up ERP with PAT Installation',
      description: 'Fix settings and install necessary integration files',
      name: 'set-up-erp',
      dataTestId: 'set-up-erp-step',
    },
    {
      label: 'Validate Connection',
      description: 'Verify your setup with a quick ERP ping',
      name: 'verify-connections',
      dataTestId: 'verify-connections-step',
    },
  ],
};
