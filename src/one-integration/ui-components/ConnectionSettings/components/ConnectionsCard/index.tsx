import React from 'react';
// components
import { ConnectionHeartIcon, ExternalLinkIcon } from '@cleartax/icons';
import { Button, Stack, StackDirection, Text } from '@cleartax/mint';
// types
import { ConnectionsCardProps } from '../../types';
// context
import { useConnectionSettingsContext } from '../../states';
// styles
import * as Styles from './ConnectionsCard.module.scss';

const ConnectionsCard: React.FC<ConnectionsCardProps> = ({ title, subTitle, handleCreateConnection }) => {
  const { t } = useConnectionSettingsContext();
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['connections-card']}>
      <ConnectionHeartIcon width='2.5rem' height='2.5rem' />
      <Stack direction={StackDirection.TopDown} className={Styles['connection-card-text-container']}>
        <Text className={Styles['card-title']}>{title}</Text>
        <Text className={Styles['card-sub-title']}>{subTitle}</Text>
        {/* <Text className={Styles['card-text']}>{t('by Clear', 'by Clear')}</Text> */}
      </Stack>
      <Button fullWidth iconRight={<ExternalLinkIcon />} onClick={handleCreateConnection}>
        {t('Connect', 'Connect')}
      </Button>
    </Stack>
  );
};

export default ConnectionsCard;
