import React, { useCallback, useState } from 'react';
import get from 'lodash/get';

// components
import { CloudArrowUpIcon } from '@cleartax/icons';
import { Button, Label, Stack, StackDirection, TabPane, Tabs } from '@cleartax/mint';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import ShowDqReport from './ShowDqReport';

// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';

// types
import { DqReportContainerProps } from '../types';

// styles
import * as Styles from '../ConfigureParameter.module.scss';

const DqReportContainer: React.FC<DqReportContainerProps> = ({ dqReportData }) => {
  const { onError } = useDataQualityContext();

  const [isDownloading, setIsDownloading] = useState(false);
  const [s3UrlToDownloadHtml, setS3UrlToDownloadHtml] = useState(dqReportData[0] || {});

  const downloadDQReport = useCallback(async () => {
    setIsDownloading(true);
    try {
      const response = await fetch(get(s3UrlToDownloadHtml, 's3Url', ''), {
        method: 'GET',
      });
      const blob = await response.blob();

      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;

      link.download = `${get(s3UrlToDownloadHtml, 'name', '')}.html`;

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    } catch (error) {
      onError('Failed to download DQ report');
      setIsDownloading(false);
    }
  }, [onError, s3UrlToDownloadHtml]);

  const handleTabChange = useCallback(
    (_e: any, id: number) => {
      setS3UrlToDownloadHtml(dqReportData[id]);
    },
    [dqReportData],
  );

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['data-quality-content']}>
      <CollapsibleCard
        defaultOpen
        isCollapsible={false}
        headerConfig={{
          title: 'Clear has taken a sample 1000 rows from your erp and created this data quality report',
          subtitle: 'To understand our assessment process, click here',
          iconStart: <CloudArrowUpIcon />,
          iconEnd: (
            <Button
              hierarchy='outlined-primary'
              text='Download DQ Report'
              onClick={downloadDQReport}
              loading={isDownloading}
              disabled={isDownloading || !s3UrlToDownloadHtml.s3Url}
            />
          ),
        }}
      >
        <Tabs
          onTabChange={handleTabChange}
          variant='rounded'
          defaultTab={0}
          tabClassName={Styles['dq-show-tabs']}
          containerClassName={Styles['dq-show-tabs-content']}
        >
          {dqReportData.map((dqReport, index) => (
            <TabPane key={index} tabId={index} tab={dqReport.name}>
              <ShowDqReport s3UrlToDownloadHtml={dqReport} />
            </TabPane>
          ))}
        </Tabs>
      </CollapsibleCard>
      <Label
        size='sm'
        text='If you feel the data is inaccurate, you can review and change configurations in the next step'
        className={Styles['dq-report-footer']}
      />
    </Stack>
  );
};

export default DqReportContainer;
