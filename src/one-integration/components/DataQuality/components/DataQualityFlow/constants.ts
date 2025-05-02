export const STEP_CONFIGS = {
  min: 1,
  max: 4,
  stepDetails: [
    {
      label: 'Check data quality',
      description: 'Uncover ERP data health insights',
      name: 'check-data-quality',
      dataTestId: 'check-data-quality-step',
    },
    {
      label: 'Configure & review testing parameters',
      description: 'Provide testing documents and validate extraction & transformation logics',
      name: 'configure-parameter',
      dataTestId: 'configure-parameter-step',
    },
    {
      label: 'Set up scheduler',
      description: 'Schedule data quality checks and receive reports',
      name: 'set-up-scheduler',
      dataTestId: 'set-up-scheduler-step',
    },
    {
      label: 'Finalise Integration',
      description: 'Evaluate and confirm integration setup',
      name: 'activate-connection',
      dataTestId: 'activate-connection-step',
    },
  ],
};

export enum DataQualityStepEnum {
  CHECK_DATA_QUALITY = 1,
  CONFIGURE_PARAMETER = 2,
  SET_UP_SCHEDULER = 3,
  ACTIVATE_CONNECTION = 4,
}
