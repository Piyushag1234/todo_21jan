import React from 'react';
import { get } from 'lodash';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';
import { ModalProps, ReconRequestDtoMatchTypeEnum, ReconSection, ReconStatus } from '@cleartax/clear-recon-ui-core';
import {
  DATA_BROWSER_TENANT,
  DATA_BROWSER_PRODUCT,
  GL_RECON_DOWNLOAD_CONFIG,
  DocumentLevelTabs,
} from '../../constants';
import {
  generateDocumentFilters,
  extractFiltersForSummaryView,
  generateGLVoucherFilters,
  extractFiltersForInput,
  extractGstinNodeIds,
} from '../../utils/reconFilterUtils';
import { createReconSections } from '../../utils/reconSectionsUtil';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers

export const ReconHeading = 'Input/Receivable GL vs Purchase Register';

export const getGlVsPrSections = (): ReconSection[] =>
  createReconSections('GL_VS_PR_MATCHING', 'GL_VS_PR_MATCHING_GLC', true);

export const GLvsPRFilterText = new Map([
  [
    ReconRequestDtoMatchTypeEnum.IndGlVsPr,
    [
      {
        displayName: 'Input Tax GL',
        filter: 'lhsDocumentFilter',
      },
      {
        displayName: 'Purchase Register',
        filter: 'rhsDocumentFilter',
      },
    ],
  ],
]);

export const GlVsPrReconStatusList: ReconStatus[] = [
  {
    status: 'Exact Match',
    variant: 'success',
    description: 'Same voucher number is present in both GL and PR and have the same ITC claim amount',
    subStatus: [],
  },
  {
    status: 'Mismatch',
    variant: 'warning',
    description: 'Same voucher number is present in both GL and PR, but the ITC claim amount differs.',
    subStatus: [],
  },
  {
    status: 'Missing in PR',
    variant: 'critical',
    description: 'Transactions that are present in the General Ledger (GL) but not in Purchase Register (PR)',
    subStatus: [
      {
        status: 'Business Place Missing',
        description:
          "A missing business place in a voucher means the transaction's specific location or entity isn't identified.",
      },
      {
        status: 'Adjustment / rectification entries',
        description:
          'Adjustment entries that are passed to rectify errors and update financial data, not included in Sales/Purchase registers.',
      },
      {
        status: 'Accounting - Inter tax type transfers',
        description:
          'Inter Tax Type Transfers to adjust and reallocate amounts between different tax categories for accuracy.',
      },
      {
        status: 'Accounting - ITC expensed out entries',
        description: 'ITC Expensed Out Entries to write off unclaimed ITC as an expense due to GST restrictions.',
      },
      {
        status: 'Accounting - ITC reversal / reclaim entries',
        description:
          'ITC Reversal/Reclaim Entries to adjust claimed ITC, either returning or restoring it as per compliance.',
      },
      {
        status: 'Accounting - ITC utilisation entries',
        description:
          "ITC Utilisation Entries to offset input tax against output tax, reducing the business's tax liability.",
      },
      {
        status: 'Reversed / Cancelled Documents',
        description: 'Reversed or Cancelled Documents.',
      },
      {
        status: 'Stock Transfer within Same GSTIN',
        description:
          'Stock transfer entries adjust inventory, not sales/purchases, and should be excluded from registers.',
      },
      {
        status: 'Expense Line Item not Present',
        description: "Transactions lacking expense lines aren't valid purchases and may lead to inaccurate ITC claims.",
      },
    ],
  },
  {
    status: 'Missing in ITC GL (Zero ITC Claim in PR)',
    variant: 'critical',
    description: 'Present in the Purchase Register (PR) with Zero ITC Claims and hence absent in ITC General Ledger',
    subStatus: [],
  },
  {
    status: 'Missing in ITC GL (ITC Claim in PR)',
    variant: 'critical',
    description: 'Present in the Purchase Register (PR) and have ITC claimed but still absent in ITC General Ledger',
    subStatus: [],
  },
];

export const GL_VS_PR_RECON_DOWNLOAD_CONFIG = GL_RECON_DOWNLOAD_CONFIG;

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
  isPurchaseTrinoEnabled,
  ownerId,
}: DocumentViewModalPropsParams): ModalProps => {
  const multiIdempotentKeys = ownerId ? [ownerId, DocumentLevelKeys.PURCHASE_LINE] : [DocumentLevelKeys.PURCHASE_LINE];

  const purchasePreFilter =
    (typedSection === SectionType.document || typedSection === SectionType.document_gl_view)
      ? generateDocumentFilters(
          documentData,
          typedReconType || ReconRequestDtoMatchTypeEnum.IndGlVsPr,
          reconViewsConfigs?.getCurrentMatchingResponse()?.payload,
        )
      : extractFiltersForSummaryView(reconViewsConfigs?.getCurrentMatchingResponse());

  const glPreFilter =
    (typedSection === SectionType.document || typedSection === SectionType.document_gl_view)
      ? generateGLVoucherFilters(documentData, reconViewsConfigs?.getCurrentMatchingResponse()?.payload)
      : extractFiltersForInput(
          reconViewsConfigs?.getCurrentMatchingResponse()?.payload?.lhsDocumentFilter?.filters ?? [],
        );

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
