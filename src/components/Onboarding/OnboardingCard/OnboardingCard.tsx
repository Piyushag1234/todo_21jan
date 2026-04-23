import { Button, Text } from '@cleartax/mint';
import * as OnboardingCardStyles from './OnboardingCard.module.scss';
// import { ChevronRightLBodytextIcon } from '@cleartax/ct-icons';
import React, { useState } from 'react';
// import { OnboardingModal } from '../OnboardingModal';
import { ChevronRightLLabelIcon } from '@cleartax/ct-icons';

const OnboardingCard = () => {
  const [open, setOpen] = useState(false);
  const toggleModal = () => {
    setOpen(!open);
  };

  return (
    <div className={OnboardingCardStyles['onboarding-card-container']}>
      <div>
        <Text size={'xlarge'} colorClass={OnboardingCardStyles['header']}>
          Set up GL Recon Configurations for accurate reconciliationsssss.
        </Text>
        <Text size={'medium'} colorClass={OnboardingCardStyles['sub-header']}>
          Without this setup, we can&apos;t run effective recons for you or provide accurate data.
        </Text>
      </div>
      <div className={OnboardingCardStyles['onboarding-card-actions']}>
        <Button
          text='Configure Now'
          onClick={toggleModal}
          iconRight={<ChevronRightLLabelIcon height={'1em'} width={'1em'} />}
        ></Button>
      </div>
      {/* <OnboardingModal
        open={open}
        onClose={toggleModal}
        onClick={() => {
          console.log();
        }}
      /> */}
    </div>
  );
};

export default OnboardingCard;
