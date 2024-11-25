import { useCallback, useMemo } from 'react';

import { useFilterSidebarState, useOpenApiV2, useToast } from '@cleartax/mint';
import { AxiosError, AxiosResponse } from 'axios';
import get from 'lodash/get';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { DocumentFilterDTOBusinessHierarchyNodeTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { getErrorToastConfig } from 'config/notification';
import {
  GetDocumentCountsRequestType,
  PublicDocumentReadApiService,
  PublicDocumentReadApiServiceInstance,
} from 'services/clear-harvester/public-document-read-api';

import { useAuthenticationContext } from '../context/AuthenticationContext';
import { useIngestionTenantContext } from '../context/IngestionTenantContext';
import { useTabDataContext } from '../context/TabDataContext';
import { getFilterPayload, getIfMandatoryFilterApplied } from '../utils/filterConfig';
import { useHeaderTimeFilterState } from '../context/HeaderTimeFIlterContext';

interface UseGetHarvesterSummaryReturnType {
  fetchDocumentCount: (sheetName: string) => void;
}

export const useGetHarvesterSummary = (
  onSuccess?: (data?: DocumentCountSummaryResponse) => void,
  onError?: () => void,
): UseGetHarvesterSummaryReturnType => {
  const { Toast } = useToast();

  const { orgId, userId, mode, businessHierarchyNodeType, businessHierarchyNodeIdList, productName } =
    useAuthenticationContext();
  const { tenant, tenantConfig } = useIngestionTenantContext();
  const {
    templateType,
    templateConfig: { notClosableFilters },
  } = useTabDataContext();

  /**
   * Filters -
   * There are 3 types of filters
   * 1. Sidebar Filters
   * 2. Header Filters (biz, fy, quarter)
   * 3. Smart Filters
   *
   * DO NOT INCLUDE SMART FILTERS IN viewSummary
   *
   */
  const {
    state: { appliedFilterState },
  } = useFilterSidebarState();
  const { headerTimeFilter = {} } = useHeaderTimeFilterState();

  const totalFilters = useMemo(
    () => ({
      ...appliedFilterState,
      ...headerTimeFilter,
    }),
    [appliedFilterState, headerTimeFilter],
  );

  const onGetDocumentCountSuccess = useCallback(
    (data: DocumentCountSummaryResponse) => {
      onSuccess && onSuccess(data);
    },
    [onSuccess],
  );

  const onApiError = useCallback(
    (error: AxiosError | AxiosResponse) => {
      Toast.add(getErrorToastConfig(get(error, 'message', '')));
      onError && onError();
    },
    [Toast, onError],
  );

  const { callOpenApi } = useOpenApiV2<
    PublicDocumentReadApiService,
    DocumentCountSummaryResponse,
    GetDocumentCountsRequestType
  >(
    PublicDocumentReadApiServiceInstance,
    PublicDocumentReadApiServiceInstance.getDocumentCounts,
    onGetDocumentCountSuccess,
    onApiError,
  );

  const fetchDocumentCount = useCallback(
    (sheetName: string) => {
      const isMandatoryFilterApplied = getIfMandatoryFilterApplied(totalFilters, notClosableFilters);
      if (
        (!!notClosableFilters?.length && isMandatoryFilterApplied) ||
        (!notClosableFilters?.length && !isMandatoryFilterApplied)
      ) {
        if (templateType && sheetName && businessHierarchyNodeType)
          callOpenApi({
            orgUnitId: orgId,
            userId,
            mode: mode,
            templateType,
            documentFilterDTO: {
              businessHierarchyOrgId: orgId,
              businessHierarchyNodeType:
                businessHierarchyNodeType as unknown as DocumentFilterDTOBusinessHierarchyNodeTypeEnum,
              businessHierarchyNodeIdList,
              templateType,
              sheetName,
              filterMetaDataList: getFilterPayload(totalFilters, tenantConfig, templateType, sheetName),
            },
            options: {
              headers: {
                'x-cleartax-tenant': tenant,
                'x-cleartax-product': productName,
                'x-node-id': businessHierarchyNodeIdList[0],
                'x-node-type': businessHierarchyNodeType,
              },
            },
          });
      } else if (onSuccess) {
        onSuccess({});
      }
    },
    [
      totalFilters,
      businessHierarchyNodeIdList,
      businessHierarchyNodeType,
      callOpenApi,
      mode,
      notClosableFilters,
      onSuccess,
      orgId,
      productName,
      templateType,
      tenant,
      tenantConfig,
      userId,
    ],
  );

  return useMemo(() => ({ fetchDocumentCount }), [fetchDocumentCount]);
};
