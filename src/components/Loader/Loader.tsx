import React from 'react';

// components
import { Stack, StackDirection, If, Unless, Image, Spinner, Text } from '@cleartax/mtsg-ui';

// style
import * as LoaderStyles from './LoaderStyles.module.scss';

// constants
import { NO_DATA_ICON, LOADER_TEXTS } from './constants';
import { S3TableSyncResponseSyncStateEnum } from '@/clients/ingestion-config-service';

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
          <Image className={LoaderStyles['icon']} imgSrc={NO_DATA_ICON} />
          <Stack direction={StackDirection.LeftToRight}>
            <Text size='medium'>{LOADER_TEXTS.API_FAILED}</Text>
          </Stack>
        </If>
        <If condition={downloadStatus === S3TableSyncResponseSyncStateEnum.InProgress}>
          <Text size='medium'>{LOADER_TEXTS.WAITING_FOR_DATA} </Text>
        </If>
      </Unless>
    </Stack>
  );
};

export default SyncLoader;
