import React from 'react';
// components
import { Stack, StackDirection, Text, Image, Button } from '@cleartax/mint';
// types
import { FooterCardProps } from './types';
// styles
import * as Styles from './GuideJourney.module.scss';

const FooterCard: React.FC<FooterCardProps> = ({ label, description, imgSrc, actionText, actionCallback }) => {
  return (
    <Stack className={Styles['footer-card']}>
      <Image imgSrc={imgSrc} className={Styles['sap-certificate-img']} />
      <Stack direction={StackDirection.TopDown} className={Styles['footer-text-box']}>
        <Stack direction={StackDirection.TopDown}>
          <Text className={Styles['footer-card-header']}>{label}</Text>
          <Text className={Styles['subtitle-text']}>{description}</Text>
        </Stack>
        <Button hierarchy='text-primary' className={Styles['action-button']} onClick={actionCallback}>
          {actionText}
        </Button>
      </Stack>
    </Stack>
  );
};
export default FooterCard;
