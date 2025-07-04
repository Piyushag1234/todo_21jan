import React from 'react';
import { get } from 'lodash';

// types
import { DocumentLevelKeys, SectionType } from '@/recons/config/types';
import { ModalProps, ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import {
  DATA_BROWSER_TENANT,
  DATA_BROWSER_PRODUCT,
  GL_RECON_DOWNLOAD_CONFIG,
  DocumentLevelTabs,
} from '@/recons/config/constants';
import {
  generateDocumentFilters,
  extractFiltersForSummaryView,
  generateGLVoucherFilters,
  extractFiltersForInput,
  extractGstinNodeIds,
  extractFiltersForSummaryViewInNewRecons,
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
  isPurchaseTrinoEnabled?: boolean;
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
  isPurchaseTrinoEnabled,
  ownerId,
}: {
  typedSection: string | string[] | undefined;
  openTotalDoc: any;
  documentData: any;
  handleCloseTotalDoc: () => void;
  handleCloseDocData: () => void;
  typedReconType: any;
  currentMatchingInfo: any;
  isPurchaseTrinoEnabled?: boolean;
  ownerId?: string;
}): any => {
  const multiIdempotentKeys = ownerId ? [ownerId, 'PURCHASE_LINE'] : ['PURCHASE_LINE'];

  const purchasePreFilter =
    typedSection === 'document' || typedSection === 'document_gl_view'
      ? generateDocumentFilters(documentData, typedReconType, currentMatchingInfo)
      : extractFiltersForSummaryViewInNewRecons(currentMatchingInfo);

  const glPreFilter =
    typedSection === 'document' || typedSection === 'document_gl_view'
      ? generateGLVoucherFilters(documentData, currentMatchingInfo)
      : extractFiltersForInput(currentMatchingInfo?.lhsDocumentFilter?.filters ?? []);

  const purchaseDataType = isPurchaseTrinoEnabled ? 'PURCHASE_LINE_TRINO' : 'PURCHASE_LINE';

  const tabConfig = [
    {
      TabTitle: 'Purchase',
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
      TabTitle: 'General Ledger',
      disabled: false,
      component: <DataBrowserWrapper dataType={'GL'} idempotentKey={'GL'} preFilter={glPreFilter} />,
      key: 'GL',
    },
  ];

  return {
    title: typedSection === 'summary' ? 'Documents' : 'Voucher Number',
    subTitle:
      typedSection === 'summary'
        ? ''
        : get(documentData, 'document_number_GL') ||
          get(documentData, 'document_number_PR') ||
          get(documentData, 'document_number_SR'),
    isOpen: typedSection === 'summary' ? !!openTotalDoc : !!documentData,
    onClose: typedSection === 'summary' ? handleCloseTotalDoc : handleCloseDocData,
    tabConfig,
  };
};
