import React from 'react';

// components
import { Button, Stack, StackDirection, Text } from '@cleartax/mint';
import { ArrowRightIcon } from '@cleartax/icons';

// styles
import * as Styles from './GLReconSetupBanner.module.scss';
import { useHistory } from 'react-router-dom';

const GLReconSetupBanner: React.FC = () => {
  const history = useHistory();

  const onAddConfig = () => {
    history.push({
      pathname: '/gl-stream/gl-config',
    });
  };

  return (
    <Stack direction={StackDirection.LeftToRight} className={Styles['gl-recon-setup-banner']}>
      <Stack direction={StackDirection.TopDown}>
        <Text size='xlarge' colorClass='text-gray-900'>
          Set up GL Recon Configurations for accurate reconciliations.
        </Text>
        <Text size='medium' colorClass='text-gray-600'>
          {`Without this setup, we can't run effective recons for you or provide accurate data.`}
        </Text>
      </Stack>
      <Button hierarchy='filled-primary' size='lg' iconRight={<ArrowRightIcon />} onClick={onAddConfig}>
        Configure Now
      </Button>
    </Stack>
  );
};

export default GLReconSetupBanner;
