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

import { ReconSection, ReconRequestDtoMatchTypeEnum, ReconStatus, ModalProps } from '@cleartax/clear-recon-ui-core';
import { createReconSections } from '../../utils/reconSectionsUtil';
import { useGetPublicRlsToken } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

export const ReconHeading = 'Output tax/Payable GL vs Sales Register';

export const getGlVsSrSections = (): ReconSection[] =>
  createReconSections('GL_VS_SR_MATCHING', 'GL_VS_SR_MATCHING_GLC', true);

export const GLvsSRFilterText = new Map([
  [
    ReconRequestDtoMatchTypeEnum.IndGlVsSr,
    [
      {
        displayName: 'Output Tax / Payable GL',
        filter: 'lhsDocumentFilter',
      },
      {
        displayName: 'Sales Register',
        filter: 'rhsDocumentFilter',
      },
    ],
  ],
]);

export const GlVsSrReconStatusList: ReconStatus[] = [
  {
    status: 'Exact Match',
    variant: 'success',
    description: 'Same voucher number is present in both GL and SR and has the same GST tax amount.',
    subStatus: [],
  },
  {
    status: 'Mismatch',
    variant: 'warning',
    description: 'Same voucher number is present in both GL and SR, but the output GST tax amount differs',
    subStatus: [
      {
        status: '<=1 Rs Difference',
        description: 'The difference in values between GL and the registers is between -1 to +1',
      },
      {
        status: 'Tax Type Difference ',
        description:
          'The tax type between GL and the register is not same. IGST in GL and CGST/SGST in Register or vise-versa',
      },
    ],
  },
  {
    status: 'Missing in SR',
    variant: 'critical',
    description:
      'Transactions that are present in the General Ledger (GL) but are not in Sales Register (SR). Few legit entries in this bucket that do not require action are Canceled docs, Adjustment entries etc.',
    subStatus: [
      {
        status: 'GST Tax Liability Payment via ITC',
        description:
          'GST knock-off entries correct GST balances for accurate compliance but should not appear in the Sales Register to avoid distorting actual sales-related GST figures',
      },
      {
        status: 'Accounting - Adjustment / Rectification Entries',
        description:
          'Adjustment entries that are passed to rectify errors and update financial data, not included in Sales/Purchase registers.',
      },
      {
        status: 'Accounting - Inter Tax Type Transfers',
        description:
          'Inter Tax Type Transfers to adjust and reallocate amounts between different tax categories for accuracy.',
      },
      {
        status: 'Business Place Missing',
        description:
          "A missing business place in a voucher means the transaction's specific location or entity is not identified.",
      },
      {
        status: 'Reversed / Cancelled Documents',
        description: 'Reversed or cancelled documents.',
      },
      {
        status: 'Stock Transfer within Same GSTIN',
        description:
          'Stock transfer entries adjust inventory, not sales/purchases, and should be excluded from registers.',
      },
      {
        status: 'Customer Line Item Not Present',
        description:
          'Transactions without a customer line item are not true sales documents, as they do not represent actual sales to customers.',
      },
      {
        status: 'Revenue Line Item Not Present',
        description:
          'Transactions without a revenue line item are not true sales documents, as they do not reflect actual sales to customers.',
      },
      {
        status: 'RCM Purchases',
        description:
          'The documents are purchase documents and not true sales. Output tax is being considered based on RCM, and thus the document is missing in the Sales Register.',
      },
      {
        status: 'Unbalanced Voucher',
        description: 'A voucher with missing line items as Sum(Debit) - Sum(Credit) != 0',
      },
    ],
  },
  {
    status: 'Missing in GL',
    variant: 'critical',
    description: 'Present in the Purchase Register (PR) and have ITC claimed but still absent in ITC General Ledger',
    subStatus: [],
  },
  {
    status: 'Missing in output tax GL',
    variant: 'critical',
    description:
      'Transactions that are present in the Sales Register (SR) but not in Output tax GL. Few legit entries in this bucket that do not require action are Sales invoice with zero output.',
    subStatus: [
      {
        status: 'Different Company Code',
        description:
          'The same PAN is linked to multiple company codes, but the documents belong to a different company code than the one used for the reconciliation, causing them to be missing in the GL',
      },
      {
        status: 'Zero tax value document',
        description:
          'Documents such as non-taxable, exempt supplies which have no claimable tax component in it will be missing in Tax GLs',
      },
      {
        status: 'Non - Zero tax value document',
        description:
          'Documents which have claimaible tax components associated with it, however are still missing in GL. Need further deep dive',
      },
    ],
  },
];

export const GL_VS_SR_RECON_DOWNLOAD_CONFIG = GL_RECON_DOWNLOAD_CONFIG;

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
          typedReconType || ReconRequestDtoMatchTypeEnum.IndGlVsSr,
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
