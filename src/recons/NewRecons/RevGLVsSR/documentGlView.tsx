import React from 'react';
import { get } from 'lodash';

// types
import { DocumentLevelKeys, SectionType } from '@/recons/config/types';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { ModalProps } from 'components/DocumentViewModal';
import {
  DATA_BROWSER_TENANT,
  DATA_BROWSER_PRODUCT,
  GL_RECON_DOWNLOAD_CONFIG,
  DocumentLevelTabs,
} from '@/recons/config/constants';
import {
  generateDocumentFilters,
  generateGLVoucherFilters,
  extractFiltersForInput,
  extractGstinNodeIds,
  extractFiltersForSummaryViewInNewRecons,
  generateStatusCancelledFilters,
} from '@/recons/config/utils/reconFilterUtils';

import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers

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

export interface DocumentViewModalPropsParams {
  typedSection: string | string[] | undefined;
  openTotalDoc: any;
  documentData: any;
  handleCloseTotalDoc: () => void;
  handleCloseDocData: () => void;
  typedReconType: any;
  currentMatchingInfo: any;
  isSalesTrinoEnabled?: boolean;
  ownerId?: string;
}

export const getDocumentViewModalProps = ({
  typedSection,
  openTotalDoc,
  documentData,
  handleCloseTotalDoc,
  handleCloseDocData,
  typedReconType,
  currentMatchingInfo,
  isSalesTrinoEnabled,
}: DocumentViewModalPropsParams): ModalProps => {
  const multiIdempotentKeys = currentMatchingInfo?.ownerId
    ? [currentMatchingInfo?.ownerId, DocumentLevelKeys.SALES_LINE]
    : [DocumentLevelKeys.SALES_LINE];

  const salesPreFilter =
    typedSection === SectionType.document || typedSection === SectionType.document_gl_view
      ? generateDocumentFilters(
          documentData,
          typedReconType || ReconRequestDtoMatchTypeEnum.IndRevGlVsSr,
          currentMatchingInfo,
        )
      : [...extractFiltersForSummaryViewInNewRecons(currentMatchingInfo), ...generateStatusCancelledFilters()];

  const glPreFilter =
    typedSection === SectionType.document || typedSection === SectionType.document_gl_view
      ? generateGLVoucherFilters(documentData, currentMatchingInfo)
      : extractFiltersForInput(currentMatchingInfo?.lhsDocumentFilter?.filters ?? []);

  const salesDataType = isSalesTrinoEnabled ? DocumentLevelKeys.SALES_LINE_TRINO : DocumentLevelKeys.SALES_LINE;

  const tabConfig = [
    {
      TabTitle: DocumentLevelTabs.SALES,
      disabled: false,
      component: (
        <DataBrowserWrapper
          dataType={salesDataType}
          multiIdempotentKeys={multiIdempotentKeys}
          preFilter={salesPreFilter}
        />
      ),
      key: salesDataType,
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
    title: typedSection === SectionType.summary ? 'Documents' : '',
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
