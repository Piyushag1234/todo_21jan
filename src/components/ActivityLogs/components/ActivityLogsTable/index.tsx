import React, { useMemo } from 'react';
import get from 'lodash/get';

// components
import ActivityLogsTableHeader from '@/components/ActivityLogs/components/ActivityLogsTable/ActivityLogsTableHeader';
import BulkDownloadAction from '@/components/ActivityLogs/components/BulkDownloadAction';
import CreateActivityLogsModal from '@/components/ActivityLogs/components/CreateActivityLogsModal';
import { handleCustomRowCheckboxRender } from '@/components/ActivityLogs/components/CustomRenderer';
import { If, Stack, StackDirection } from '@cleartax/mtsg-ui';

// lazy imports
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowserTableWithoutProvider'));

// hooks
import useActivityLogsTable from '@/components/ActivityLogs/hooks/useActivityLogsTable';
import { useQuery } from '@/shared/hooks/useQuery';

// store
import useActivityLogsStore from '@/components/ActivityLogs/store';

// renderer
import {
  activityLogsCustomRenderer,
  columnStyleConfig,
  getCustomRenderer,
} from '@/components/ActivityLogs/renderer/customRenderers';

// constants
import { ACTIVITY_LOGS_COLUMNS } from '@/components/ActivityLogs/renderer/constants';
import {
  ActivityLogsTableDataType,
  ActivityLogsTableTenant,
} from '@/components/ActivityLogs/components/ActivityLogsTable/constants';

// styles
import * as Styles from '@/components/ActivityLogs/components/ActivityLogsTable/ActivityLogsTable.module.scss';

const ActivityLogsTable: React.FC = () => {
  const { remountActivityLogsTable, isCreateActivityModalOpen, ingestionTemplates, integrationConnectionTableData } = useActivityLogsStore();
  const { query } = useQuery();
  const erpInstanceId = get(query, 'erpInstanceId', '') as string;
  const integrationId = get(query, 'integrationId', '') as string;
  const {
    models: { isFetchingRlsToken, rlsTokenData },
    actions: {
      getRequestLevelDownload,
      createNewActivity,
      handleCreateActivity,
      handleCloseCreateActivityModal,
      handleBackButtonClick,
      handleCellClick,
    },
  } = useActivityLogsTable();

  // Find the current integration row to get limitEnabled
  const currentIntegrationRow = useMemo(() => {
    return integrationConnectionTableData.find(
      row => row.integrationId === integrationId && row.erpInstanceId === erpInstanceId
    );
  }, [integrationConnectionTableData, integrationId, erpInstanceId]);

  const limitEnabled = currentIntegrationRow?.limitEnabled ?? false;

  const handleCustomRowCheckboxClickCallback = (e: React.ChangeEvent<HTMLInputElement>, info: any): void => {
    const toggleHandler = info.getToggleSelectedHandler();
    toggleHandler(e);
  };

  const tableConfig = useMemo(
    () => ({
      showAggregateTable: false,
      showFilters: true,
      showNativeFilters: true,
      showActionDropdown: true,
      actionConfig: {
        customTableActions: [],
        customTableLevelActions: [],
        dropdownMenuWidth: 'width-lg',
        tableActions: {
          showPivotAction: false,
          showAggregateAction: false,
          showSortAction: false,
        },
      },
      columnStyleConfig: columnStyleConfig,
      customRenderers: getCustomRenderer(activityLogsCustomRenderer.document, ACTIVITY_LOGS_COLUMNS, handleCellClick),
      rowSelectionConfig: {
        selectChildRowsByDefault: false,
        showRowSelection: true,
        showSelectAll: true,
        customRowSelectionRenderer: (info: any) =>
          handleCustomRowCheckboxRender(info, handleCustomRowCheckboxClickCallback),
        uniqueColumnKey: 'id',
      },
      expandableRowConfig: {
        enableExpandableRows: true,
        expandFirstRowByDefault: true,
      },
    }),
    [handleCellClick],
  );

  return (
    <If condition={!isFetchingRlsToken && !!rlsTokenData && !!rlsTokenData?.data?.token}>
      <div key={remountActivityLogsTable}>
        <Stack direction={StackDirection.TopDown}>
          <ActivityLogsTableHeader onBack={handleBackButtonClick} onCreateActivity={handleCreateActivity} />
          <div className={Styles['activity-logs-table']}>
            <ClearDataBrowser
              tableConfig={tableConfig}
              tenant={ActivityLogsTableTenant}
              dataType={ActivityLogsTableDataType}
              rls={rlsTokenData?.data}
              baseFilters={[]}
              tableVariant={'VIRTUALIZED'}
              downloadConfig={{
                onStart: () => '',
                onFinish: () => '',
                showDownloadAction: false,
              }}
              customTimeComponent={
                <BulkDownloadAction onClickDownload={getRequestLevelDownload} erpInstanceId={erpInstanceId} />
              }
              filterConfig={{
                isMatchingCaseEnabled: true,
              }}
              idempotentKey={'mainRequestView'}
              customHeaders={{
                'x-erp-instance-id': erpInstanceId,
                ...(integrationId ? { 'x-integration-id': integrationId } : {}),
              }}
            />
          </div>
          <If condition={isCreateActivityModalOpen}>
            <CreateActivityLogsModal
              ingestionTemplates={ingestionTemplates}
              onClose={handleCloseCreateActivityModal}
              createNewActivity={createNewActivity}
              limitEnabled={limitEnabled}
            />
          </If>
        </Stack>
      </div>
    </If>
  );
};

export default ActivityLogsTable;
