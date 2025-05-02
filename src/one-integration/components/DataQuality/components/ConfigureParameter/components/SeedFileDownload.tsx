import React from 'react';

// components
import { CloudArrowUpIcon } from '@cleartax/icons';
import { Stack, StackDirection } from '@cleartax/mint';
import { Button as UploadButton } from '@cleartax/mtsg-ui';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import FileCard from '../../FileCard';

// styles
import * as Styles from '../ConfigureParameter.module.scss';

const SeedFileDownload: React.FC = () => {
  return (
    <CollapsibleCard
      defaultOpen
      isCollapsible={false}
      headerConfig={{
        title: 'Seed file configuration',
        subtitle: 'Download the folder and unzip files to review or re-configure seed files',
        iconStart: <CloudArrowUpIcon />,
      }}
    >
      <Stack direction={StackDirection.TopDown} className={Styles['dq-report']}>
        <FileCard fileDetails={{ name: 'Sale seed folder' }}>
          <Stack className={Styles['action-btn-container']}>
            <UploadButton variant='outlined' text='Download' className={Styles['download-dq-btn']} />
            <UploadButton variant='outlined' text='Upload' className={Styles['download-dq-btn']} />
          </Stack>
        </FileCard>
        <FileCard fileDetails={{ name: 'Purchase seed folder' }}>
          <Stack className={Styles['action-btn-container']}>
            <UploadButton variant='outlined' text='Download' className={Styles['download-dq-btn']} />
            <UploadButton variant='outlined' text='Upload' className={Styles['download-dq-btn']} />
          </Stack>
        </FileCard>
      </Stack>
    </CollapsibleCard>
  );
};

export default SeedFileDownload;
