import React, { useCallback, useMemo } from 'react';
import { useLocation, useHistory } from 'react-router-dom';

// components
import GLReconConfigHeader from '@/components/GLReconConfig/components/GLReconConfigHeader';
import { If, Stack, StackDirection, Overlay } from '@cleartax/mtsg-ui';
import CustomImportConfigurations from '@/components/GLReconConfig/components/CustomImportConfigurations';
import BulkUpdateDrawer from '@/components/GLReconConfig/components/BulkUpdateDrawer';
import IngestionUI from 'ingestion-ui-remote/IngestionUI';

// track event
import * as trackEvent from 'enterprise-shell-remote/Track';

// lazy imports
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowserTableWithoutProvider'));

// axios instance
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

// hooks
import useGLReconConfig from '@/components/GLReconConfig/hooks/useGLReconConfig';
import { useNotification } from 'enterprise-shell-remote/NotificationService';
import useInterval from '@/shared/hooks/useInterval';

// store
import useGLReconConfigStore from '@/components/GLReconConfig/store';

// utils
import { isActivityStatusInTerminalState } from '@/components/GLReconConfig/utils';
import { getOrgIdFromStorage } from '@/utils/common';

// types
import { Product } from '@/components/DataBrowser/types';

// renderer
import { glReconConfigCustomRenderer, getCustomRenderer } from '@/components/GLReconConfig/renderer/customRenderers';

// constants
import { GL_RECON_CONFIG_COLUMNS } from '@/components/GLReconConfig/renderer/constants';
import {
  GLReconConfigTenant,
  GLReconConfigDataType,
  GLReconConfigTableIdempotencyKey,
  GL_RECON_CONFIG_SETTINGS_DOWNLOAD_CONFIG,
} from '@/components/GLReconConfig/constants';

// styles
import * as Styles from '@/components/GLReconConfig/components/GLReconConfigTable.module.scss';

// memoized components
const MemoizedClearDataBrowser = React.memo(ClearDataBrowser);

const GLReconConfigTable: React.FC = (): React.ReactElement => {
  const {
    models: { isFetchingRlsToken, rlsTokenData, glReconSettingsCustomActions, aliasMap },
    actions: { handleBackButtonClick, handleBulkUpdateCallback, getActivityStatus, onCloseBulkUpdateDrawer },
  } = useGLReconConfig();
  const location = useLocation();
  const history = useHistory();

  const {
    isBulkUpdateDrawerOpen,
    isIngestionEnabled,
    activityId,
    activityStatus,
    initialFilters,
    remountDataBrowserKey,
    setIsIngestionEnabled,
    setRemountDataBrowserKey,
  } = useGLReconConfigStore();

  const tableConfig = useMemo(
    () => ({
      showAggregateTable: false,
      showFilters: true,
      showNativeFilters: false,
      showActionDropdown: true,
      actionConfig: {
        downloadActionHeading: 'Table level actions',
        customTableActions: glReconSettingsCustomActions.customTableActions,
        customTableLevelActions: [],
        dropdownMenuWidth: 'width-lg',
        tableActions: {
          showPivotAction: false,
          showAggregateAction: false,
          showSortAction: true,
        },
      },
      customRenderers: getCustomRenderer(glReconConfigCustomRenderer.document, GL_RECON_CONFIG_COLUMNS),
      rowSelectionConfig: {
        showRowSelection: true,
        showSelectAll: true,
        uniqueColumnKey: 'unique_id',
      },
    }),
    [glReconSettingsCustomActions],
  );

  useInterval(
    () => {
      if (activityStatus && !isActivityStatusInTerminalState(activityStatus)) {
        getActivityStatus({ id: activityId || '' });
      }
    },
    !isActivityStatusInTerminalState(activityStatus) ? 5000 : null,
  );

  const dataBrowserProps = useMemo(
    () => ({
      tableConfig,
      tenant: GLReconConfigTenant,
      dataType: GLReconConfigDataType,
      rls: rlsTokenData?.data,
      baseFilters: initialFilters,
      tableVariant: 'VIRTUALIZED' as const,
      downloadConfig: GL_RECON_CONFIG_SETTINGS_DOWNLOAD_CONFIG,
      customTimeComponent: <CustomImportConfigurations />,
      filterConfig: {
        isMatchingCaseEnabled: true,
      },
      idempotentKey: GLReconConfigTableIdempotencyKey,
    }),
    [tableConfig, rlsTokenData?.data, initialFilters],
  );

  const handleIngestionClose = useCallback(() => {
    setIsIngestionEnabled(false);
    setRemountDataBrowserKey(remountDataBrowserKey + 1);
    const queryParams = new URLSearchParams(location.search);
    if (queryParams.has('ingestionAction') || queryParams.has('activityId')) {
      queryParams.delete('activityId');
      queryParams.delete('ingestionAction');
      history.replace({
        search: queryParams.toString(),
      });
    }
  }, [setIsIngestionEnabled, setRemountDataBrowserKey, remountDataBrowserKey, location.search, history]);

  return (
    <div className={Styles['gl-recon-config-table-container']}>
      <Stack direction={StackDirection.TopDown}>
        <GLReconConfigHeader onBack={handleBackButtonClick} />
        <If condition={!isFetchingRlsToken && !!rlsTokenData && !!rlsTokenData?.data?.token}>
          <div className={Styles['gl-recon-config-table']} key={remountDataBrowserKey}>
            <MemoizedClearDataBrowser {...dataBrowserProps} />
          </div>
        </If>
        <If condition={isIngestionEnabled}>
          <Overlay>
            <IngestionUI
              axiosOverrideInstance={AxiosInstance}
              env={process.env.APP_ENV === 'local' ? 'development' : process.env.APP_ENV}
              tenant={'RECONSETTINGS'}
              isWorkflowClosable={true}
              unitOrgId={getOrgIdFromStorage()}
              handleClose={handleIngestionClose}
              nodeType={'ORGANISATION'}
              nodeId={getOrgIdFromStorage()}
              useNotification={useNotification}
              xAuthzCTProduct={Product.GL_STREAM}
              trackingService={{ ...trackEvent }}
            />
          </Overlay>
        </If>
        <If condition={isBulkUpdateDrawerOpen}>
          <BulkUpdateDrawer
            onCloseDrawer={onCloseBulkUpdateDrawer}
            onBulkUpdate={handleBulkUpdateCallback}
            aliasMap={aliasMap}
            isActivityStatusAvailableAndInTerminalState={
              !!activityStatus ? isActivityStatusInTerminalState(activityStatus) : true
            }
          />
        </If>
      </Stack>
    </div>
  );
};

export default GLReconConfigTable;
