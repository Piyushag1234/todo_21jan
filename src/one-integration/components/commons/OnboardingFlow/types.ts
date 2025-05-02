export interface OnboardingFlowProps {
  currentStep: number;
  handleFlowNext: () => void;
  handleFlowBack: () => void;
  stepConfigs: StepConfigType;
}

export interface StepConfigType {
  min: number;
  max: number;
  stepDetails: Array<StepDetailsType>;
}
export interface StepDetailsType {
  label: string;
  description: string;
  name: string;
  dataTestId: string;
}
