import React, { useContext, useEffect } from 'react';
import { useHistory } from 'react-router-dom';

// components
import ConnectionSettingsHeader from './components/ConnectionSettingsHeader';
import ConnectionSettingsContainer from './components/ConnectionSettingsContainer';
import { ActivityLogsWrapper as ActivityLogs } from '@/components/ActivityLogs';
import { If } from '@cleartax/mint';

// states
import { ConnectionSettingsProvider } from './states';

// store
import useActivityLogsStore from '@/components/ActivityLogs/store';

// utils
import { getWorkspaceIdFromStorage } from '@/utils/common';

// types
import { ConnectionSettingsProps } from './types';
import { UI, UIContext, withApp } from '@cleartax/ui-repo';

// queries
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useQuery } from '@/shared/hooks/useQuery';

// styles
import * as Styles from './ConnectionSettings.module.scss';
import { getUIEnv } from '@/components/Shell/utils';

const ConnectionSettingsComponent: React.FC<ConnectionSettingsProps> = (props) => {
  const history = useHistory();
  const { query, newQuery, pathname } = useQuery();
  const { integrationConnectionTableData, setIngestionTemplates } = useActivityLogsStore();
  const { actionType, workspaceId: queryWorkspaceId } = query;
  const queryClient = new QueryClient();
  const workSpaceId = getWorkspaceIdFromStorage();
  const { axiosInstance } = useContext(UIContext);

  const handleViewLogs = (erpInstanceId: string, index: number, integrationId?: string) => {
    setIngestionTemplates(integrationConnectionTableData[index]?.ingestionTemplates ?? []);
    history.push({
      pathname: pathname,
      search: newQuery({ ...query, erpInstanceId, integrationId: integrationId ?? '', actionType: 'VIEW_LOGS' }),
    });
  };

  const updatedProps = {
    ...props,
    handleViewLogs,
  };

  useEffect(() => {
    if (workSpaceId) {
      const params = new URLSearchParams(location.search);
      params.delete('actionType');
      params.delete('erpInstanceId');
      history.replace({
        pathname: pathname,
        search: params.toString(),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workSpaceId]);

  useEffect(() => {
    if (!queryWorkspaceId) {
      history.replace({
        pathname: pathname,
        search: newQuery({ ...query, workspaceId: workSpaceId }),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryWorkspaceId, workSpaceId]);

  return (
    <UI baseUrl={'/api/enterprise-orchestrator'} env={getUIEnv()} axiosInstance={axiosInstance}>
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
    </UI>
  );
};

const ConnectionSettings = React.memo(withApp(ConnectionSettingsComponent));

export default ConnectionSettings;
