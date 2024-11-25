import { useCallback, useMemo } from 'react';

import { useOpenApiV2, useToast } from '@cleartax/mint';
import { AxiosError, AxiosResponse } from 'axios';
import get from 'lodash/get';

import {
  PublicReportsApiService,
  PublicReportsApiServiceInstance,
  TriggerDownloadHarvesterReportRequestType,
} from 'services/clear-harvester/public-report-api';
import { useAuthenticationContext } from '../context/AuthenticationContext';
import { getErrorToastConfig } from 'config/notification';
import { ActionValue } from '../types';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service';
import {
  DocumentFilterDTOTemplateTypeEnum,
  FilterMetaDataFilterTypeEnum,
  PublicReportRequestDTOFormatEnum,
  PublicReportRequestDTOReportTypeEnum,
  PublicReportRequestDTOVersionEnum,
} from 'clients/clear-harvester';
import { DOCUMENT_LABEL } from '../constants';

export const useDownloadHarvesterReport = ({
  onFailure,
  onSuccess,
}: {
  onFailure?: () => void;
  onSuccess?: (res: string) => void;
}): { downloadHarvesterReport: (actionConfig: ActionValue) => void; loading: boolean } => {
  const { Toast } = useToast();
  const {
    businessHierarchyNodeIdList = [],
    businessHierarchyNodeType,
    productName,
    businessNodeIdentifiersList = [],
  } = useAuthenticationContext();

  const onApiError = useCallback(
    (error: AxiosError | AxiosResponse) => {
      Toast.add(getErrorToastConfig(get(error, 'message')));
      onFailure && onFailure();
    },
    [Toast, onFailure],
  );

  const { callOpenApi, loading } = useOpenApiV2<
    PublicReportsApiService,
    string,
    TriggerDownloadHarvesterReportRequestType
  >(
    PublicReportsApiServiceInstance,
    PublicReportsApiServiceInstance.triggerDownloadHarvesterReport,
    onSuccess,
    onApiError,
  );

  const downloadHarvesterReport = useCallback(
    (actionConfig: ActionValue) => {
      const {
        filterState,
        tenant = TenantProductResponseTenantTypeEnum.Tdsv2Payable,
        mode = '',
        areAllRecordsSelected,
        selectedRecords,
        templateType = DocumentFilterDTOTemplateTypeEnum.Tdsv2Payable,
      } = actionConfig || {};

      const recordIdsFilter = areAllRecordsSelected
        ? []
        : (selectedRecords?.size || 0) > 0
        ? [
            {
              filterKey: 'transactionId',
              filterValues: Array.from(selectedRecords?.values() || []).map((row) => row?.rowData?.transactionId || ''),
              filterType: FilterMetaDataFilterTypeEnum.In,
            },
          ]
        : [];

      callOpenApi({
        mode: 'tds',
        tenant,
        templateType,
        nodeId: businessHierarchyNodeIdList?.[0] || '',
        nodeType: businessHierarchyNodeType || '',
        xCleartaxProduct: productName,
        reportGenerationRequest: {
          format: PublicReportRequestDTOFormatEnum.Excel,
          version: PublicReportRequestDTOVersionEnum.V1,
          reportType: PublicReportRequestDTOReportTypeEnum.TdsPayableData,
          filterInfo: {
            filterMetaDataList: [...(filterState || []), ...recordIdsFilter],
          },
          encodedClientInfo: JSON.stringify({
            ...(businessHierarchyNodeIdList?.[0]
              ? {
                  business: {
                    identifier: businessNodeIdentifiersList?.[0],
                    id: businessHierarchyNodeIdList?.[0],
                    nodeType: businessHierarchyNodeType,
                  },
                }
              : {}),
            templateType,
            tenant,
            mode,
            reportTypeLabel: '',
            documentLabel: DOCUMENT_LABEL,
            productName: productName,
          }),
        },
        options: {
          headers: {
            'x-cleartax-tenant': tenant,
            'x-cleartax-product': productName,
            'x-node-id': businessHierarchyNodeIdList?.[0],
            'x-node-type': businessHierarchyNodeType,
          },
        },
      });
    },
    [businessHierarchyNodeIdList, businessHierarchyNodeType, businessNodeIdentifiersList, callOpenApi, productName],
  );

  return useMemo(() => ({ downloadHarvesterReport, loading }), [downloadHarvesterReport, loading]);
};
