import { useCallback, useEffect, useMemo } from 'react';
import { useHistory } from 'react-router-dom';

// queries
import { useGetPublicRlsToken } from '@/queries/publicRlsController';

// utils
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { getQueryFieldsFromTableConfig } from '@/recons/data-viewer/utils';

// store
import useGLReconConfigStore from '@/components/GLReconConfig/store';

// hooks
import { useTableConfig } from 'clear-data-viewer-remote/Hooks';
import { useBulkUpdate, useGetActivityForReconSettings } from '@/queries/reconSettingsController';
import { useToast } from 'enterprise-shell-remote/ToastService';

// utils
import { getGLReconSettingsCustomActions, getInitialFilters } from '@/components/GLReconConfig/utils';
import { getErrorToastConfig } from '@/config/notificationConfig';

// constants
import { SideBarOptionsEnum, SideBarRoutes } from '@/components/DataBrowserSidebar/constant';
import { ComponentType, DataBrowserTableTenant } from '@/recons/data-viewer/constants';
import {
  BULK_UPDATE_ACTIVITY_ERROR_NOTIFICATION_MESSAGE,
  BULK_UPDATE_ERROR_NOTIFICATION_MESSAGE,
  GLReconConfigDataType,
  GLReconConfigSettingsTemplateType,
  GLReconConfigSettingsTenantType,
  GLReconConfigTableIdempotencyKey,
  GLReconConfigTenant,
} from '@/components/GLReconConfig/constants';

// types
import { GenerateRlsTokenResponse } from '@/clients/ingestion-iceberg-api';
import { UseGLReconConfigResponse } from '@/components/GLReconConfig/types';
import { Tenant } from '@/queries/types';

const useGLReconConfig = (): UseGLReconConfigResponse => {
  const {
    setRlsTokenData,
    setIsBulkUpdateDrawerOpen,
    setSelectedRows,
    setActivityStatus,
    setActivityId,
    setInitialFilters,
  } = useGLReconConfigStore();
  const history = useHistory();
  const { Toast } = useToast();

  const hadleFetchRlsTokenSuccess = useCallback(
    (data: GenerateRlsTokenResponse) => {
      setRlsTokenData(data);
    },
    [setRlsTokenData],
  );

  const { data: rlsTokenData, isFetching: isFetchingRlsToken } = useGetPublicRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    Tenant.GL_STREAM,
    'GL_RECON_SETTINGS' as any,
    true,
  );

  const handleBackButtonClick = () => {
    history.push({
      pathname: SideBarRoutes[SideBarOptionsEnum.Home],
    });
  };
  const { data: reconSettingsConfigData, isFetching: isReconSettingsConfigLoading } = useTableConfig(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    DataBrowserTableTenant.GL_STREAM,
    ComponentType.VIEW,
    GLReconConfigDataType,
    GLReconConfigTableIdempotencyKey,
  );

  const aliasMap = reconSettingsConfigData?.data?.columnConfigs?.reduce((map: Record<string, any>, item: any) => {
    const alias = item.column.alias || item.column.columnName;
    map[alias] = item;
    return map;
  }, {});

  const initialFilters = getInitialFilters().map(({ column, comparisonOp, logicalOp, value }) => {
    return ClearDataBrowserUtils?.createFilterConfig(column, 'BOOLEAN', comparisonOp, value, logicalOp);
  });

  useEffect(() => {
    if (initialFilters.length > 0) {
      setInitialFilters(initialFilters);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const aggregateQueryStatement = useMemo(() => {
    if (!isReconSettingsConfigLoading) {
      return ClearDataBrowserUtils?.getSelectQueryStatement({
        tableId: reconSettingsConfigData?.data?.id,
        templateType: reconSettingsConfigData?.data?.templateType,
        fields: getQueryFieldsFromTableConfig(reconSettingsConfigData?.data?.columnConfigs),
        sorting: [],
        filterState: null,
        baseFilters: initialFilters,
        size: reconSettingsConfigData?.data?.maxPageSize,
        columnConfigMap: aliasMap,
      });
    }
  }, [
    isReconSettingsConfigLoading,
    reconSettingsConfigData?.data?.id,
    reconSettingsConfigData?.data?.templateType,
    reconSettingsConfigData?.data?.columnConfigs,
    reconSettingsConfigData?.data?.maxPageSize,
    initialFilters,
    aliasMap,
  ]);

  const { mutate: getActivityStatus } = useGetActivityForReconSettings({
    onSuccess: (response) => {
      setActivityStatus(response?.data);
    },
    onError: () => {
      Toast.add(getErrorToastConfig(BULK_UPDATE_ACTIVITY_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const { mutate: bulkUpdate } = useBulkUpdate({
    cookie: '',
    xWorkspaceId: getWorkspaceIdFromStorage(),
    onSuccess: (response) => {
      if (response?.data?.payload) {
        setActivityId(response?.data?.payload);
        getActivityStatus({ id: response?.data?.payload || '' });
      } else {
        Toast.add(getErrorToastConfig(BULK_UPDATE_ERROR_NOTIFICATION_MESSAGE));
      }
    },
    onError: () => {
      Toast.add(getErrorToastConfig(BULK_UPDATE_ERROR_NOTIFICATION_MESSAGE));
    },
  });

  const handleBulkUpdateCallback = useCallback(
    (updatedBulkUpdateRequest: any, filtersFromWhereClause: any) => {
      bulkUpdate({
        xCleartaxOrgunit: getOrgIdFromStorage(),
        xCleartaxUser: '',
        bulkUpdateRequest: {
          ...updatedBulkUpdateRequest,
          userInputArgs: {
            sourceBusinessHierarchyNodeId: getWorkspaceIdFromStorage(),
            sourceBusinessHierarchyNodeType: 'WORKSPACE',
            templateType: GLReconConfigSettingsTemplateType,
            tenant: GLReconConfigSettingsTenantType,
            customTemplateName: GLReconConfigSettingsTemplateType,
          },
          statement: { ...aggregateQueryStatement?.statement, where: filtersFromWhereClause },
          tenant: GLReconConfigTenant,
          rlsToken: rlsTokenData?.data?.token,
        },
        xCleartaxProduct: 'GL_STREAM',
        xClearNodeType: 'ORGANISATION',
        xClearNodeId: getOrgIdFromStorage(),
      });
    },
    [aggregateQueryStatement, bulkUpdate, rlsTokenData?.data?.token],
  );

  const handleBulkUpdateAction = useCallback(
    (selectedRows: any) => {
      setIsBulkUpdateDrawerOpen(true);
      setSelectedRows(selectedRows);
    },
    [setIsBulkUpdateDrawerOpen, setSelectedRows],
  );

  const glReconSettingsCustomActions = useMemo(() => {
    return getGLReconSettingsCustomActions(handleBulkUpdateAction);
  }, [handleBulkUpdateAction]);

  useEffect(() => {
    if (rlsTokenData) {
      hadleFetchRlsTokenSuccess(rlsTokenData?.data as GenerateRlsTokenResponse);
    }
  }, [hadleFetchRlsTokenSuccess, rlsTokenData]);

  const onCloseBulkUpdateDrawer = useCallback(() => {
    setIsBulkUpdateDrawerOpen(false);
    setActivityId(null);
    setActivityStatus(null);
  }, [setIsBulkUpdateDrawerOpen, setActivityId, setActivityStatus]);

  return {
    models: {
      isFetchingRlsToken,
      rlsTokenData,
      glReconSettingsCustomActions,
      aliasMap,
      initialFilters,
    },
    actions: {
      handleBackButtonClick,
      handleBulkUpdateCallback,
      getActivityStatus,
      onCloseBulkUpdateDrawer,
    },
  };
};

export default useGLReconConfig;
