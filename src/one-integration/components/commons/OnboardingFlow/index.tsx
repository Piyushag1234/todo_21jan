import React from 'react';
// components
import { StepWizard, StepNavWrapper, StepNavFlow, StepNav, StepStatesType } from '@cleartax/mtsg-ui';
import { Stack, Button, StackDirection, Label, If } from '@cleartax/mint';
import { ArrowLeftIcon, ArrowRightIcon } from '@cleartax/icons';
// types
import { OnboardingFlowProps } from './types';
// styles
import * as Styles from './OnboardingFlow.module.scss';

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({
  currentStep,
  stepConfigs,
  handleFlowBack,
  handleFlowNext,
}) => {
  const getStatus = (step: number) => {
    if (step === currentStep) {
      return StepStatesType.CURRENT;
    }
    if (step < currentStep) {
      return StepStatesType.DONE;
    }
    return StepStatesType.PENDING;
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['input-connection-flow']}>
      <StepNavWrapper initialStep={1} currentStep={currentStep} totalSteps={stepConfigs.max}>
        <StepWizard
          className={Styles['input-connection-flow-container']}
          withSideNav={true}
          dataId='step-wizard-container'
          navControl='main'
          footerProps={{
            disableBack: false,
            disableFrwd: false,
          }}
        >
          {stepConfigs.stepDetails.map((step, index) => (
            <StepNavFlow key={index + 1}>
              <StepNav
                label={step.label}
                {...(currentStep === index + 1 && { description: step.description })}
                name={step.name}
                key={step.name}
                status={getStatus(index + 1)}
                dataId={`${step.name}-step`}
              />
            </StepNavFlow>
          ))}
        </StepWizard>
      </StepNavWrapper>
      <Stack className={Styles['footer-action-container']}>
        <If condition={currentStep > stepConfigs.min}>
          <Button
            iconLeft={<ArrowLeftIcon />}
            hierarchy='text-tertiary'
            onClick={handleFlowBack}
            className={Styles['action-button-prev']}
          >
            <Label size='sm' text='Prev' className={Styles['action-button-text']} />
          </Button>
        </If>
        <If condition={currentStep < stepConfigs.max}>
          <Button
            iconRight={<ArrowRightIcon />}
            hierarchy='text-tertiary'
            onClick={handleFlowNext}
            className={Styles['action-button-next']}
          >
            <Label size='sm' text='Next' className={Styles['action-button-text']} />
          </Button>
        </If>
      </Stack>
    </Stack>
  );
};

export default OnboardingFlow;
