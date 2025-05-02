import React from 'react';
// components
import { Stack, StackDirection, Text, Image, If } from '@cleartax/mint';
// constants
import { NEW_CONNECTION_NEEDED_IMAGE_URL } from '../../constants';
// styles
import * as Styles from './ConnectionsFooterCard.module.scss';
import { ConnectionsFooterCardProps } from '../../types';

const ConnectionsFooterCard: React.FC<ConnectionsFooterCardProps> = ({ title, subTitle, children }) => {
  return (
    <Stack className={Styles['need-connection-view-container']}>
      <Image imgSrc={NEW_CONNECTION_NEEDED_IMAGE_URL} className={Styles['need-connection-image']} />
      <Stack direction={StackDirection.TopDown}>
        <Text size='large' className={Styles['text-title']}>
          {title}
        </Text>
        <If condition={!!subTitle}>
          <Text size='small' className={Styles['subtitle-text']}>
            {subTitle}
          </Text>
        </If>
      </Stack>
      <If condition={!!children}>{children}</If>
    </Stack>
  );
};

export default ConnectionsFooterCard;
