import React from 'react';
import { useHistory, useLocation } from 'react-router-dom';

// components
import { Button, Stack, StackDirection, Text, Image } from '@cleartax/mint';
import { RefreshNoticeWarningIcon } from '@cleartax/icons';

// constants
import { NO_RECON_CONFIG_IMAGE } from '@/one-integration/constants/urls';

// styles
import * as Styles from '@/recons/components/GLReconConfigMissing/GLReconConfigMissing.module.scss';

const GLReconConfigMissing: React.FC = () => {
  const history = useHistory();

  const onAddConfig = () => {
    history.push({
      pathname: '/gl-stream/gl-config',
    });
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['gl-recon-config-missing-container']}>
      <Stack direction={StackDirection.LeftToRight} className={Styles['gl-recon-config-missing-banner']}>
        <div className={Styles['gl-recon-config-missing-banner-left-content']}>
          <RefreshNoticeWarningIcon width='2rem' height='2rem' />
          <div>
            <Text size='small' colorClass='text-yellow-500' bold='semibold'>
              GL Recon config is missing. This will lead to failure in recon results.
            </Text>
            <Text size='small' colorClass='text-gray-600'>
              It is recommended to set up these configurations for a complete experience and access to recon
              functionality
            </Text>
          </div>
        </div>
        <Button
          hierarchy='text-primary'
          size='sm'
          onClick={onAddConfig}
          className={Styles['gl-recon-config-missing-banner-right-content']}
        >
          Add GL recon config
        </Button>
      </Stack>
      <Stack direction={StackDirection.TopDown} className={Styles['gl-recon-config-missing-content']}>
        <Image
          imgSrc={NO_RECON_CONFIG_IMAGE}
          alt='No recon config'
          className={Styles['no-recon-config-settings-image']}
        />
        <Text size='large' bold='bold' colorClass='text-gray-900' className={Styles['no-recon-config-settings-text']}>
          No reconciliation results to show: Configuration Required
        </Text>
        <Text size='medium' colorClass='text-gray-600' className={Styles['no-recon-config-settings-text-description']}>
          The recon couldn&apos;t be run because your GL Recon configuration is not set up.
          <br />
          Please configure it to run accurate reconciliations.
        </Text>
        <Button hierarchy='filled-primary' size='lg' onClick={onAddConfig}>
          Configure Now
        </Button>
      </Stack>
    </Stack>
  );
};

export default GLReconConfigMissing;
