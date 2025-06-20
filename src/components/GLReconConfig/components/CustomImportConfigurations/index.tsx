import React from 'react';

// components
import { Button, Stack, StackDirection } from '@cleartax/mint';
import { UploadSimpleIcon } from '@cleartax/icons';

// store
import useGLReconConfigStore from '@/components/GLReconConfig/store';

// styles
import * as Styles from './CustomImportConfigurations.module.scss';

export const ImportConfigurationsButton: React.FC = () => {
  const { setIsIngestionEnabled } = useGLReconConfigStore();
  return (
    <Stack direction={StackDirection.LeftToRight} className={Styles['custom-import-configurations-container']}>
      <Button
        size='sm'
        hierarchy='outlined-primary'
        iconLeft={<UploadSimpleIcon />}
        onClick={() => {
          setIsIngestionEnabled(true);
        }}
      >
        Import configurations
      </Button>
    </Stack>
  );
};

export default ImportConfigurationsButton;
