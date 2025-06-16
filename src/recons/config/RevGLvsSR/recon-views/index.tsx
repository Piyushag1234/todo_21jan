import React from 'react';
import { get } from 'lodash';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';

// utils
import {
  extractFiltersForInput,
  extractFiltersForSummaryView,
  generateDocumentFilters,
  generateGLVoucherFilters,
  generateStatusCancelledFilters,
  extractGstinNodeIds,
} from '../../utils/reconFilterUtils';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
import {
  DATA_BROWSER_PRODUCT,
  DATA_BROWSER_TENANT,
  DocumentLevelTabs,
  GL_RECON_DOWNLOAD_CONFIG,
} from '../../constants';

import { ModalProps, ReconRequestDtoMatchTypeEnum, ReconSection, ReconStatus } from '@cleartax/clear-recon-ui-core';
import { createReconSections } from '../../utils/reconSectionsUtil';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

export const ReconHeading = 'Revenue GL vs Sales Register';

export const getRevGlVsSrSections = (): ReconSection[] =>
  createReconSections('REV_GL_VS_SR_MATCHING', 'REV_GL_VS_SR_MATCHING_GLC', true);

export const RevGLvsSRFilterText = new Map([
  [
    ReconRequestDtoMatchTypeEnum.IndRevGlVsSr,
    [
      {
        displayName: 'Revenue GL',
        filter: 'lhsDocumentFilter',
      },
      {
        displayName: 'Sales Register',
        filter: 'rhsDocumentFilter',
      },
    ],
  ],
]);

export const RevGlVsSrReconStatusList: ReconStatus[] = [
  {
    status: 'Exact Match',
    variant: 'success',
    description: 'Same voucher number is present in both Revenue GL and SR and has the same taxable amount.',
    subStatus: [],
  },
  {
    status: 'Mismatch',
    variant: 'warning',
    description: 'Same voucher number is present in both Revenue GL and SR, but the taxable amount differs.',
    subStatus: [
      {
        status: '<=1 Rs Difference',
        description: 'The difference in values between GL and the registers is between -1 to +1',
      },
    ],
  },
  {
    status: 'Missing in SR',
    variant: 'critical',
    description:
      'Transactions that are present in the General Ledger (GL) but are not in Sales Register (SR) Few legit entries in this bucket that don’t require action are Canceled docs, Adjustment entries etc',
    subStatus: [
      {
        status: 'Unbalanced Voucher',
        description: 'A voucher with missing line items as Sum(Debit) - Sum(Credit) =! 0',
      },
      {
        status: 'Reversed / Cancelled Documents',
        description: 'Reversed or Cancelled Documents.',
      },
      {
        status: 'Business Place Missing',
        description:
          "A missing business place in a voucher means the transaction's specific location or entity isn't identified.",
      },
    ],
  },
  {
    status: 'Missing in Revenue GL',
    variant: 'critical',
    description:
      'Transactions that are present in the Sales Register (SR) but not in Revenue GL Few legit reasons for documents in this bucket include manual invoices needing posting,100% discount supplies, etc.',
    subStatus: [
      {
        status: 'Different Company Code',
        description:
          'The same PAN is linked to multiple company codes, but the documents belong to a different company code than the one used for the reconciliation, causing them to be missing in the GL',
      },
    ],
  },
];

export const REV_GL_VS_SR_RECON_DOWNLOAD_CONFIG = GL_RECON_DOWNLOAD_CONFIG;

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
  reconViewsConfigs,
  isSalesTrinoEnabled,
  ownerId,
}: DocumentViewModalPropsParams): ModalProps => {
  const multiIdempotentKeys = ownerId ? [ownerId, DocumentLevelKeys.SALES_LINE] : [DocumentLevelKeys.SALES_LINE];

  const salesPreFilter =
    (typedSection === SectionType.document || typedSection === SectionType.document_gl_view)
      ? generateDocumentFilters(
          documentData,
          typedReconType || ReconRequestDtoMatchTypeEnum.IndRevGlVsSr,
          reconViewsConfigs?.getCurrentMatchingResponse()?.payload,
        )
      : [
          ...extractFiltersForSummaryView(reconViewsConfigs?.getCurrentMatchingResponse()),
          ...generateStatusCancelledFilters(),
        ];

  const glPreFilter =
    (typedSection === SectionType.document || typedSection === SectionType.document_gl_view)
      ? generateGLVoucherFilters(documentData, reconViewsConfigs?.getCurrentMatchingResponse()?.payload)
      : extractFiltersForInput(
          reconViewsConfigs?.getCurrentMatchingResponse()?.payload?.lhsDocumentFilter?.filters ?? [],
        );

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
