import React from 'react';

// components
import ActivityLogsTable from './components/ActivityLogsTable';
import { Product } from '../DataBrowser/types';

// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

export const ActivityLogsWrapper: React.FC = () => {
  return (
    <ClearDataBrowserProviderWrapper product={Product.GL_STREAM}>
      <ActivityLogs />
    </ClearDataBrowserProviderWrapper>
  );
};

export const ActivityLogs: React.FC = () => {
  return <ActivityLogsTable />;
};
