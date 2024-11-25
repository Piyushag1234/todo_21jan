import { useCallback, useMemo } from 'react';

import { useFilterSidebarState, useOpenApiV2, useToast } from '@cleartax/mint';
import { AxiosError, AxiosResponse } from 'axios';
import get from 'lodash/get';

import { DocumentFilterDTOBusinessHierarchyNodeTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { getErrorToastConfig } from 'config/notification';
import {
  GetDocumentDataRequestType,
  PublicDocumentReadApiService,
  PublicDocumentReadApiServiceInstance,
} from 'services/clear-harvester/public-document-read-api';

import { PAGE_SIZE } from '../constants';
import { useAuthenticationContext } from '../context/AuthenticationContext';
import { useIngestionTenantContext } from '../context/IngestionTenantContext';
import { useSummaryContext } from '../context/SummaryContext';
import { useTabDataContext } from '../context/TabDataContext';
import { getFilterPayload, getIfMandatoryFilterApplied } from '../utils/filterConfig';
import { useSmartFilterState } from '../context/SmartFilterContext';
import { useHeaderTimeFilterState } from '../context/HeaderTimeFIlterContext';

interface UseGetHarvesterDataReturnType {
  fetchDocumentData: (pageNumber?: number) => void;
}

export const useGetHarvesterData = (
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
  onSuccess?: (data: DocumentSummaryResponseDTO[]) => void,
  onError?: () => void,
): UseGetHarvesterDataReturnType => {
  const { Toast } = useToast();
  const { orgId, userId, mode, businessHierarchyNodeType, businessHierarchyNodeIdList, productName } =
    useAuthenticationContext();
  const { tenant, tenantConfig } = useIngestionTenantContext();
  const {
    templateType,
    templateConfig: { notClosableFilters = [] },
  } = useTabDataContext();
  const { sheetName } = useSummaryContext();
  /**
   * Filters -
   * There are 3 types of filters
   * 1. Sidebar Filters
   * 2. Header Filters (biz, fy, quarter)
   * 3. Smart Filters
   *
   */
  const {
    state: { appliedFilterState },
  } = useFilterSidebarState();
  const { smartFilterState } = useSmartFilterState();
  const { headerTimeFilter = {} } = useHeaderTimeFilterState();

  const totalFilters = useMemo(
    () => ({
      ...appliedFilterState,
      ...smartFilterState,
      ...headerTimeFilter,
    }),
    [appliedFilterState, smartFilterState, headerTimeFilter],
  );

  const onGetDocumentDataSuccess = useCallback(
    (data: DocumentSummaryResponseDTO[]) => {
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
    DocumentSummaryResponseDTO[],
    GetDocumentDataRequestType
  >(
    PublicDocumentReadApiServiceInstance,
    PublicDocumentReadApiServiceInstance.getDocumentData,
    onGetDocumentDataSuccess,
    onApiError,
  );

  const fetchDocumentData = useCallback(
    (pageNumber?: number) => {
      const isMandatoryFilterApplied = getIfMandatoryFilterApplied(totalFilters, notClosableFilters);

      // Boolean(notClosableFilters.length) XOR isMandatoryFilterApplied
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
              businessHierarchyNodeType: businessHierarchyNodeType as DocumentFilterDTOBusinessHierarchyNodeTypeEnum,
              businessHierarchyNodeIdList,
              templateType,
              sheetName,
              pageNumber,
              pageSize: PAGE_SIZE,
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
      } else setLoading(false);
    },
    [
      totalFilters,
      notClosableFilters,
      setLoading,
      templateType,
      sheetName,
      callOpenApi,
      orgId,
      userId,
      mode,
      businessHierarchyNodeType,
      businessHierarchyNodeIdList,
      tenantConfig,
      tenant,
      productName,
    ],
  );

  return useMemo(() => ({ fetchDocumentData }), [fetchDocumentData]);
};
