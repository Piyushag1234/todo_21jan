import React, { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import get from 'lodash/get';

// components
import { If, Spinner, SpinnerSize, Stack, StackDirection, Text, Unless, Image } from '@cleartax/mint';

// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';

// constants
import { NO_DATA_IMAGE } from 'one-integration/constants/urls';

// types
import { ShowDqReportProps } from '../types';

// styles
import * as Styles from '../ConfigureParameter.module.scss';

const ShowDqReport: React.FC<ShowDqReportProps> = ({ s3UrlToDownloadHtml }) => {
  const { onError } = useDataQualityContext();
  const [htmlContent, setHtmlContent] = useState('');
  const [ishtmlContentLoading, setIsHtmlContentLoading] = useState(false);

  const fetchHtmlContent = useCallback(async () => {
    setIsHtmlContentLoading(true);
    try {
      const res = await axios.get(get(s3UrlToDownloadHtml, 's3Url', ''));
      if (res.data) {
        setHtmlContent(res.data);
        setIsHtmlContentLoading(false);
      }
    } catch (error) {
      onError('Failed to show DQ report');
      setIsHtmlContentLoading(false);
    }
  }, [onError, s3UrlToDownloadHtml]);

  useEffect(() => {
    if (!!get(s3UrlToDownloadHtml, 's3Url', '')) {
      fetchHtmlContent();
    }
  }, [fetchHtmlContent, s3UrlToDownloadHtml]);
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['dq-report']}>
      <If condition={ishtmlContentLoading}>
        <Stack direction={StackDirection.TopDown} className={Styles['full-page-loader']}>
          <Spinner size={SpinnerSize.LARGE} />
          <Text className={Styles['loading-text']}>Loading DQ Report</Text>
        </Stack>
      </If>
      <Unless condition={ishtmlContentLoading}>
        <If condition={!!htmlContent}>
          <iframe srcDoc={htmlContent} width='100%' height='100%' className={Styles['dq-report-iframe']} />
        </If>
        <Unless condition={!!htmlContent}>
          <Stack direction={StackDirection.TopDown} className={Styles['full-page-loader']}>
            <Image imgSrc={NO_DATA_IMAGE} alt='No data' className={Styles['nodata-image']} />
            <Text className={Styles['loading-text']}>No data</Text>
          </Stack>
        </Unless>
      </Unless>
    </Stack>
  );
};

export default ShowDqReport;
