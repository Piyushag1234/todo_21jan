import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import get from 'lodash/get';
// components
import {
  MaxTable,
  Stack,
  StackDirection,
  Text,
  useOpenApiWithAxiosResponse,
  If,
  Unless,
  Button,
  ReactTooltip,
} from '@cleartax/mint';
import { TableSkeleton } from './TableSkeleton';
import ConnectionsCard from '../ConnectionsCard';
import ConnectionsFooterCard from '../ConnectionsFooterCard';
// context
import { FullPageDisplay, UIContext, usePagePermissionConfigs } from '@cleartax/ui-repo';
import { useConnectionSettingsContext } from '../../states';
// config
import { getConnectionsTableConfig } from './columnConfig';
// API and models
import { PagePermissionConfigs } from '@/clients/ct-orchestrator-api/models/page-permission-configs';
// services
import { OneIntegrationService } from '../../OneIntegrationService';
// types
import { ConnectionsRowData } from '../../types';
// styles
import * as Styles from './ConnectionSettingsContainer.module.scss';
// store
import useActivityLogsStore from '@/components/ActivityLogs/store';

// constants
import { LEARN_MORE_URL, NO_ACCESS_ICON } from '../../constants';

// utils
import { getWorkspaceIdFromStorage, getOrgIdFromStorage } from '@/utils/common';

const ConnectionSettingsContainer: React.FC = () => {
  const { direction, axiosInstance } = useContext(UIContext);
  const { handleViewConnection, onError, handleCreateConnection, t, handleViewLogs, isSuperAdmin } =
    useConnectionSettingsContext();

  // Zustand store
  const { setIntegrationConnectionTableData } = useActivityLogsStore();

  const [tableData, setTableData] = useState<ConnectionsRowData[]>([]);
  const [isAllSelected, setIsAllSelected] = useState<boolean>(false);

  const workspaceId = getWorkspaceIdFromStorage();
  const organisationId = getOrgIdFromStorage();

  const [pagePermissions, setPagePermissions] = useState<PagePermissionConfigs | null>(null);
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  const onSuccessCallback = useCallback((response: PagePermissionConfigs) => {
    setPagePermissions(response);
  }, []);

  const { status } = usePagePermissionConfigs<PagePermissionConfigs>({
    pageId: 'one_integration_connection_settings',
    orgId: organisationId,
    workspaceId: workspaceId,
    userExternalId: localStorage.getItem('userExternalId') || '',
    onSuccess: onSuccessCallback,
  });

  useEffect(() => {
    setHasAccess(
      pagePermissions?.uam
        ? pagePermissions.uam['page_access']?.some((permission) => permission.allowed) || false
        : null,
    );
  }, [pagePermissions]);

  const isLoadingPermission = status === 'FETCHING' || hasAccess === null;
  const hasPermission = hasAccess || isSuperAdmin;

  const oneIntegrationService = useMemo(
    () =>
      new OneIntegrationService({
        axiosInstance,
        config: {
          headers: {
            'x-workspace-id': (workspaceId as any) ?? '',
            cookie: document.cookie ?? '',
          },
        },
      }),
    [axiosInstance, workspaceId],
  );

  const onSuccessFetchingConnections = useCallback(
    (response: { data: { result: ConnectionsRowData[] } }) => {
      const data = get(response, 'data.result', []);
      setTableData(data);
      setIntegrationConnectionTableData(data);
    },
    [setIntegrationConnectionTableData],
  );
  const onFailureFetchingConnections = useCallback(
    (error: any) => {
      onError(t('Error fetching connections', 'Error fetching connections'), error);
    },
    [onError, t],
  );

  const { callOpenApi: getAllConnections, loading } = useOpenApiWithAxiosResponse(
    oneIntegrationService,
    oneIntegrationService.getConnections,
    onSuccessFetchingConnections,
    onFailureFetchingConnections,
  );

  const handleChange = (erpInstanceId: string) => {
    const tempData = [...tableData];
    setTableData(
      tempData.map((item) => {
        if (item.erpInstanceId === erpInstanceId) {
          item.isChecked = !item.isChecked;
        }
        return item;
      }),
    );
    setIsAllSelected(tempData.every((item) => item.isChecked));
  };

  const handleSelectAll = () => {
    const tempData = [...tableData];
    setTableData(
      tempData.map((item) => {
        item.isChecked = !isAllSelected;
        return item;
      }),
    );
    setIsAllSelected(!isAllSelected);
  };

  const tableColumnConfig = useMemo(() => {
    return getConnectionsTableConfig({
      handleViewConnection,
      handleViewLogs,
      handleChange,
      handleSelectAll,
      isAllSelected,
      t,
    });
  }, [isAllSelected, tableData, t]);

  const openKnowMoreUrl = () => {
    open(LEARN_MORE_URL);
  };

  useEffect(() => {
    if (hasPermission) {
      getAllConnections();
    }
  }, [hasPermission]);

  if (isLoadingPermission) {
    return <TableSkeleton rowCount={2} columnCount={5} />;
  }

  if (!hasPermission) {
    return (
      <div className={Styles['no-data-wrapper']}>
        <FullPageDisplay
          iconUrl={NO_ACCESS_ICON}
          firstLine={t('You do not have access to this setting.', 'You do not have access to this setting.')}
          secondLine={t(
            'Please contact your Workspace or Product Administrator.',
            'Please contact your Workspace or Product Administrator.',
          )}
          helpText={t('Know More', 'Know More')}
          helpCallback={openKnowMoreUrl}
        />
      </div>
    );
  }

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['connections-list-container']}>
      <If condition={loading}>
        <TableSkeleton rowCount={2} columnCount={5} />
      </If>
      <Unless condition={loading}>
        <Text className={Styles['text-title']}>{t('Available Connections', 'Available Connections')}</Text>
        <ConnectionsCard
          title={t('SAP', 'SAP')}
          subTitle={t(
            'SAP connector facilitates seamless integration between your SAP system and clear.',
            'SAP connector facilitates seamless integration between your SAP system and clear.',
          )}
          handleCreateConnection={() => handleCreateConnection('SAP')}
        />
        <If condition={tableData.length === 0}>
          <ConnectionsFooterCard
            title={t('Prefer a different integration method?', 'Prefer a different integration method?')}
            subTitle={t(
              'Opt for FTP configuration for flexible and tailored data ingestion.',
              'Opt for FTP configuration for flexible and tailored data ingestion.',
            )}
          >
            <div data-tip data-for='tooltip-connect-via-ftp'>
              <Button text={t('Connect via FTP', 'Connect via FTP')} hierarchy='outlined-primary' disabled />
            </div>
          </ConnectionsFooterCard>
          <ReactTooltip
            effect='float'
            backgroundColor='#FFFFFF'
            borderColor='#E6E6E6'
            border
            place='bottom'
            multiline
            id={`tooltip-connect-via-ftp`}
          >
            <Text className={Styles['subtitle-text']}>{t('Coming soon', 'Coming soon')}</Text>
          </ReactTooltip>
        </If>
        <Unless condition={tableData.length === 0}>
          <Text className={Styles['text-title']}>{t('Connected', 'Connected')}</Text>
          <MaxTable
            columns={tableColumnConfig}
            data={tableData}
            configuration={{
              scroll: { x: '100%' },
              direction,
              className: Styles['connections-list-table'],
              rowKey: 'erpInstanceId',
            }}
          />
          <ConnectionsFooterCard
            title={t('Need a new connection?', 'Need a new connection?')}
            subTitle={t(
              'Visit our available connectors page for options.',
              'Visit our available connectors page for options.',
            )}
          >
            <Button text={t('View connections', 'View connections')} hierarchy='outlined-primary' disabled />
          </ConnectionsFooterCard>
        </Unless>
      </Unless>
    </Stack>
  );
};

export default React.memo(ConnectionSettingsContainer);
