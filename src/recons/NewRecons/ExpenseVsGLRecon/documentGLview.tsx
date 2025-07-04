import React from 'react';
import { get } from 'lodash';

// types
import { DocumentLevelKeys, SectionType } from '@/recons/config/types';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
import {
  DATA_BROWSER_PRODUCT,
  DATA_BROWSER_TENANT,
  DocumentLevelTabs,
  GL_RECON_DOWNLOAD_CONFIG,
} from '@/recons/config/constants';
import {
  extractFiltersForInput,
  generateDocumentFilters,
  generateGLVoucherFilters,
  extractGstinNodeIds,
  extractFiltersForSummaryViewInNewRecons,
} from '@/recons/config/utils/reconFilterUtils';
import { ReconRequestDtoMatchTypeEnum, ModalProps } from '@cleartax/clear-recon-ui-core';

import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { DocumentViewModalPropsParams } from '../types';

interface DataBrowserWrapperProps {
  dataType: string;
  preFilter: any;
  idempotentKey?: string;
  multiIdempotentKeys?: string[];
}

const DataBrowserWrapper: React.FC<DataBrowserWrapperProps> = ({
  dataType,
  preFilter,
  idempotentKey,
  multiIdempotentKeys,
}) => {
  const gstinNodeIds = extractGstinNodeIds(preFilter);

  const { data: rlsTokenData } = useGetPublicRlsToken(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    Tenant.GL_STREAM,
    dataType as any,
    true,
    'GSTIN',
    gstinNodeIds,
  );

  return (
    <ClearDataBrowser
      dataType={dataType}
      downloadConfig={GL_RECON_DOWNLOAD_CONFIG}
      tenant={DATA_BROWSER_TENANT.GL_STREAM}
      product={DATA_BROWSER_PRODUCT.GL_STREAM}
      {...(multiIdempotentKeys ? { multiIdempotentKeys } : { idempotentKey })}
      preFilter={preFilter}
      tableConfig={{
        customRenderers: {},
        actionConfig: {},
      }}
      rls={rlsTokenData?.data}
    />
  );
};

export const getDocumentViewModalProps = ({
  typedSection,
  openTotalDoc,
  documentData,
  handleCloseTotalDoc,
  handleCloseDocData,
  typedReconType,
  currentMatchingInfo,
  isPurchaseTrinoEnabled,
}: DocumentViewModalPropsParams): ModalProps => {
  const multiIdempotentKeys = currentMatchingInfo?.ownerId
    ? [currentMatchingInfo?.ownerId, DocumentLevelKeys.PURCHASE_LINE]
    : [DocumentLevelKeys.PURCHASE_LINE];

  const purchasePreFilter =
    typedSection === SectionType.document
      ? generateDocumentFilters(
          documentData,
          typedReconType || ReconRequestDtoMatchTypeEnum.IndExpGlVsPr,
          currentMatchingInfo,
        )
      : extractFiltersForSummaryViewInNewRecons(currentMatchingInfo);

  const glPreFilter =
    typedSection === SectionType.document
      ? generateGLVoucherFilters(documentData, currentMatchingInfo)
      : extractFiltersForInput(currentMatchingInfo?.lhsDocumentFilter?.filters ?? []);

  const purchaseDataType = isPurchaseTrinoEnabled
    ? DocumentLevelKeys.PURCHASE_LINE_TRINO
    : DocumentLevelKeys.PURCHASE_LINE;

  const tabConfig = [
    {
      TabTitle: DocumentLevelTabs.PURCHASE,
      disabled: false,
      component: (
        <DataBrowserWrapper
          dataType={purchaseDataType}
          multiIdempotentKeys={multiIdempotentKeys}
          preFilter={purchasePreFilter}
        />
      ),
      key: purchaseDataType,
    },
    {
      TabTitle: DocumentLevelTabs.GENERALLEDGER,
      disabled: false,
      component: (
        <DataBrowserWrapper
          dataType={DocumentLevelKeys.GL}
          idempotentKey={DocumentLevelKeys.GL}
          preFilter={glPreFilter}
        />
      ),
      key: DocumentLevelKeys.GL,
    },
  ];

  return {
    title: typedSection === SectionType.summary ? 'Documents' : 'Voucher Number',
    subTitle:
      typedSection === SectionType.summary
        ? ''
        : get(documentData, 'document_number_GL') ||
          get(documentData, 'document_number_PR') ||
          get(documentData, 'document_number_SR'),
    isOpen: typedSection === SectionType.summary ? !!openTotalDoc : !!documentData,
    onClose: typedSection === SectionType.summary ? handleCloseTotalDoc : handleCloseDocData,
    tabConfig,
  };
};
