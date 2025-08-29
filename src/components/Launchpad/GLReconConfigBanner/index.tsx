import React from 'react';

// components
import { Button, Stack, StackDirection, Text } from '@cleartax/mint';
import { ArrowRightIcon } from '@cleartax/icons';

// styles
import * as Styles from './GLReconConfigBanner.module.scss';
import { useHistory } from 'react-router-dom';

const GLReconConfigBanner: React.FC = () => {
  const history = useHistory();

  const onCheckNow = () => {
    history.push({
      pathname: '/gl-stream/gl-config',
    });
  };

  return (
    <Stack direction={StackDirection.LeftToRight} className={Styles['gl-recon-config-banner']}>
      <Stack direction={StackDirection.TopDown}>
        <Text size='medium' bold='semibold'>
          Customize your GL Stream like never before
        </Text>
        <Text size='small' colorClass='text-gray-600'>
          Our AI has automatically set up your GL Types and Recons based on your data. Please take a moment to review
          and confirm the settings are correct.
        </Text>
      </Stack>
      <Button hierarchy='outlined-secondary' size='lg' iconRight={<ArrowRightIcon />} onClick={onCheckNow}>
        Check Now
      </Button>
    </Stack>
  );
};

export default GLReconConfigBanner;
