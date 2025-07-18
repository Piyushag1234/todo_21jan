import React from 'react';

// components
import { Heading, Stack, StackDirection, Text } from '@cleartax/mint';
import { ArrowLeftIcon, StarClearIntelligenceIcon } from '@cleartax/icons';

// types
import { GLReconConfigHeaderProps } from '@/components/GLReconConfig/types';

// styles
import * as Styles from './GLReconConfigHeader.module.scss';

const GLReconConfigHeader: React.FC<GLReconConfigHeaderProps> = ({ onBack }) => (
  <Stack direction={StackDirection.TopDown} className={Styles['gl-recon-config-header-container']}>
    <Stack direction={StackDirection.LeftToRight} className={Styles['header-back-button']} onClick={onBack}>
      <ArrowLeftIcon width={16} height={16} />
      <Text size='small' colorClass='text-gray-700' className={Styles['header-back-button-text']}>
        Home
      </Text>
    </Stack>
    <Heading size='h4' text='GL Recon Configuration' />
    <Text size='medium' colorClass='text-gray-700' className={Styles['sub-heading']}>
      This screen helps you manage your GL types and recon applicable settings
    </Text>
    <Stack direction={StackDirection.LeftToRight} className={Styles['status']}>
      <div className={Styles['status-indicator']}>
        <StarClearIntelligenceIcon width={20} height={20} />
        <Text bold='semibold' colorClass='text-gray-800' size='small'>
          This configuration is auto-generated using Clear Intelligence AI. To update it, download, edit, and re-upload
          using Import Configuration.
        </Text>
      </div>
    </Stack>
  </Stack>
);

export default GLReconConfigHeader;
