import React from 'react';
import { useHistory } from 'react-router-dom';

// components
import ConnectionSettingsHeader from './components/ConnectionSettingsHeader';
import ConnectionSettingsContainer from './components/ConnectionSettingsContainer';
import { ActivityLogsWrapper as ActivityLogs } from '@/components/ActivityLogs';
import { If } from '@cleartax/mint';

// states
import { ConnectionSettingsProvider } from './states';

// types
import { ConnectionSettingsProps } from './types';
import { withApp } from '@cleartax/ui-repo';

// queries
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useQuery } from '@/shared/hooks/useQuery';

// styles
import * as Styles from './ConnectionSettings.module.scss';

const ConnectionSettingsComponent: React.FC<ConnectionSettingsProps> = (props) => {
  const history = useHistory();
  const { query, newQuery, pathname } = useQuery();
  const { actionType } = query;
  const queryClient = new QueryClient();

  const handleViewLogs = (erpInstanceId: string) => {
    history.push({
      pathname: pathname,
      search: newQuery({ ...query, erpInstanceId, actionType: 'VIEW_LOGS' }),
    });
  };

  const updatedProps = {
    ...props,
    handleViewLogs,
  };

  return (
    <ConnectionSettingsProvider {...updatedProps}>
      <If condition={actionType !== 'VIEW_LOGS'}>
        <ConnectionSettingsHeader />
        <ConnectionSettingsContainer />
      </If>
      <If condition={actionType === 'VIEW_LOGS'}>
        <div className={Styles['connection-settings-container']}>
          <QueryClientProvider client={queryClient}>
            <ActivityLogs />
          </QueryClientProvider>
        </div>
      </If>
    </ConnectionSettingsProvider>
  );
};

const ConnectionSettings = React.memo(withApp(ConnectionSettingsComponent));

export default ConnectionSettings;
