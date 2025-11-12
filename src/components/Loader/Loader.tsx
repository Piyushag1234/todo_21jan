import React from 'react';

// components
import { Heading, Stack, StackDirection, If, Unless, Image, Spinner } from '@cleartax/mtsg-ui';

// style
import * as LoaderStyles from './LoaderStyles.module.scss';

// constants
import { NO_DATA_ICON, LOADER_TEXTS } from './constants';
import { S3TableSyncResponseSyncStateEnum } from '@/clients/ingestion-api';

const SyncLoader: React.FC<{
  isApiFailed?: boolean;
  downloadStatus?: S3TableSyncResponseSyncStateEnum;
}> = ({ isApiFailed = false, downloadStatus }) => {
  return (
    <Stack direction={StackDirection.TopDown} className={LoaderStyles['reports-loader-container']}>
      <If
        condition={
          !downloadStatus ||
          downloadStatus === S3TableSyncResponseSyncStateEnum.InProgress ||
          downloadStatus === S3TableSyncResponseSyncStateEnum.SyncTriggered
        }
      >
        <Spinner />
      </If>
      <Unless condition={!downloadStatus}>
        <If condition={isApiFailed || downloadStatus === S3TableSyncResponseSyncStateEnum.NotInSync}>
          <Image className={'h-40'} imgSrc={NO_DATA_ICON} />
          <Stack direction={StackDirection.LeftToRight}>
            <Heading size='h5' weight='thin' text={LOADER_TEXTS.API_FAILED} />
          </Stack>
        </If>
        <If condition={downloadStatus === S3TableSyncResponseSyncStateEnum.InProgress}>
          <Heading size='h5' weight='thin' text={LOADER_TEXTS.WAITING_FOR_DATA} />
        </If>
      </Unless>
    </Stack>
  );
};

export default SyncLoader;
