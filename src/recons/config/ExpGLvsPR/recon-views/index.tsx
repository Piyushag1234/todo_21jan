import React, { useMemo } from 'react';
import { get } from 'lodash';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
import {
  DATA_BROWSER_PRODUCT,
  DATA_BROWSER_TENANT,
  DocumentLevelTabs,
  GL_RECON_DOWNLOAD_CONFIG,
} from '../../constants';
import {
  extractFiltersForInput,
  extractFiltersForSummaryView,
  generateDocumentFilters,
  generateGLVoucherFilters,
  extractGstinNodeIds,
} from '../../utils/reconFilterUtils';
import { ReconSection, ReconRequestDtoMatchTypeEnum, ReconStatus, ModalProps } from '@cleartax/clear-recon-ui-core';
import { createReconSections } from '../../utils/reconSectionsUtil';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

export const ReconHeading = 'Expense GL vs Purchase Register';

export const getExpGlVsPrSections = (): ReconSection[] => createReconSections('EXP_GL_VS_PR_MATCHING', '', false);

export const ExpGLvsPRFilterText = new Map([
  [
    ReconRequestDtoMatchTypeEnum.IndExpGlVsPr,
    [
      {
        displayName: 'Expense GL',
        filter: 'lhsDocumentFilter',
      },
      {
        displayName: 'Purchase Register',
        filter: 'rhsDocumentFilter',
      },
    ],
  ],
]);

export const ExpGlVsPrReconStatusList: ReconStatus[] = [
  {
    status: 'Exact Match',
    variant: 'success',
    description: 'Same voucher number is present in both Expense GL and PR and have the same taxable amount.',
    subStatus: [],
  },
  {
    status: 'Mismatch',
    variant: 'warning',
    description: 'Same voucher number is present in both Expense GL and PR, but the taxable amount differs.',
    subStatus: [
      {
        status: '<=1 Rs Difference',
        description: 'The difference in values between GL and the registers is between -1 to +1',
      },
    ],
  },
  {
    status: 'Missing in PR',
    variant: 'critical',
    description:
      'Transactions that are present in the General Ledger (GL) but not in Purchase Register (PR) Few legit entries in this bucket that don’t require action are Canceled docs, Adjustment entries etc',
    subStatus: [
      {
        status: 'Unbalanced Voucher',
        description: 'A voucher with missing line items as Sum(Debit) - Sum(Credit) =! 0',
      },
    ],
  },
  {
    status: 'Missing in Expense GL',
    variant: 'critical',
    description:
      'Transactions that are present in the Purchase Register (PR) but not in Expense GL Few legit reasons for documents in this bucket include manual invoices needing posting, approval delays, etc - For purchase',
    subStatus: [
      {
        status: 'Different Company Code',
        description:
          'The same PAN is linked to multiple company codes, but the documents belong to a different company code than the one used for the reconciliation, causing them to be missing in the GL',
      },
    ],
  },
];

export const EXP_GL_VS_PR_RECON_DOWNLOAD_CONFIG = GL_RECON_DOWNLOAD_CONFIG;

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
    typedSection === SectionType.document
      ? generateDocumentFilters(
          documentData,
          typedReconType || ReconRequestDtoMatchTypeEnum.IndExpGlVsPr,
          reconViewsConfigs?.getCurrentMatchingResponse()?.payload,
        )
      : extractFiltersForSummaryView(reconViewsConfigs?.getCurrentMatchingResponse());

  const glPreFilter =
    typedSection === SectionType.document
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
