import React from 'react';

// components
import ActivityLogsTable from './components/ActivityLogsTable';

// lazy import components
const ClearDataBrowserProviderWrapper = React.lazy(
  () => import('clear-data-viewer-remote/ClearDataBrowserProviderWrapper'),
);

export const ActivityLogsWrapper: React.FC = () => {
  return (
    <ClearDataBrowserProviderWrapper>
      <ActivityLogs />
    </ClearDataBrowserProviderWrapper>
  );
};

export const ActivityLogs: React.FC = () => {
  return <ActivityLogsTable />;
};
