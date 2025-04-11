import React from 'react';

// components
import { Stack, StackDirection, Text, Button } from '@cleartax/mtsg-ui';
import { DownloadIcon, WarningCircleRedIcon } from '@cleartax/icons';

// types
import { IngestionErrorReportBannerProps } from '@/recons/data-viewer/components/IngestionErrorReportBanner/types';

// styles
import * as Styles from '@/recons/data-viewer/components/IngestionErrorReportBanner/IngestionErrorReport.module.scss';

const IngestionErrorReportBanner: React.FC<IngestionErrorReportBannerProps> = ({ onDownload }) => {
  return (
    <Stack direction={StackDirection.LeftToRight} className={Styles['ingestion-error-report-banner-container']}>
      <Stack direction={StackDirection.LeftToRight} className={Styles['ingestion-error-report-banner-text']}>
        <WarningCircleRedIcon width={20} height={20} />
        <Text size='small' colorClass='text-red-700'>
          We have identified the ingestion errors and created a error report for you to fix and re-ingest the correct
          file
        </Text>
      </Stack>
      <Button
        variant='text'
        size='intermediate-small'
        className={Styles['ingestion-error-report-banner-button']}
        onClick={onDownload}
        iconLeft={<DownloadIcon />}
      >
        Download error report
      </Button>
    </Stack>
  );
};

export default IngestionErrorReportBanner;
