import React, { ReactNode } from 'react';
import { get } from 'lodash';

// styles
import * as Styles from '../../Styles.module.scss';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';
import {
  FilterMetaData,
  formatFilterKey,
  ModalProps,
  ReconRequestDtoMatchTypeEnum,
  ReconSection,
  ReconStatus,
  ResponseCurrentMatchingInfo,
} from '@cleartax/clear-recon-ui-core';
import { DATA_BROWSER_TENANT, DATA_BROWSER_PRODUCT } from '../../constants';
import {
  generateDocumentFilters,
  extractFiltersForSummaryView,
  generateGLVoucherFilters,
  extractFiltersForInput,
} from '../../utils/reconFilterUtils';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers

export const ReconHeading = 'Input/Receivable GL vs Purchase Register';

export const getGlVsPrSections = (): ReconSection[] => [
  {
    name: 'summary',
    key: 1,
    showFilters: false,
    sortable: false,
    label: 'Summary',
    dataBrowserProduct: 'GL_STREAM',
    dataBrowserTenant: 'GL_STREAM',
    dataBrowserIdempotentKey: 'SUMMARY',
    matchingType: 'GL_VS_PR_MATCHING',
  },
  {
    name: 'document',
    key: 2,
    showFilters: true,
    sortable: true,
    label: 'Document',
    dataBrowserProduct: 'GL_STREAM',
    dataBrowserTenant: 'GL_STREAM',
    dataBrowserIdempotentKey: 'DOCUMENT',
    matchingType: 'GL_VS_PR_MATCHING',
  },
];

const getDateFromReturnPeriod = (returnPeriod: string) => {
  const month = returnPeriod.slice(0, 2);
  const year = returnPeriod.slice(2);
  return `01/${month}/${year}`;
};

export const GLvsPRRenderFilter = (
  filter: FilterMetaData,
  currentMatchingResponse: ResponseCurrentMatchingInfo,
): ReactNode => {
  const { filterKey = '', filterValues = [], filterType, filterValueStart = '', filterValueEnd = '' } = filter;
  switch (filterType) {
    case 'EXACT_MATCH':
    case 'MULTISELECT':
    case 'TEXT':
      if (filterKey === 'gstinNodeId') {
        return (
          <>
            <div>PAN</div>
            <p className={'filter-value'}>{currentMatchingResponse?.payload?.name}</p>
          </>
        );
      }
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            {filterValues.slice(0, 5).join(', ')}
            {filterValues.length > 5 ? <span className={Styles['highlight']}>+{filterValues.length - 5}</span> : ''}
          </p>
        </>
      );
    case 'DATE_RANGE':
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            Start: {new Date(filterValueStart).toLocaleDateString('en-GB')} - End:{' '}
            {new Date(filterValueEnd).toLocaleDateString('en-GB')}
          </p>
        </>
      );
    case 'RETURN_PERIOD_RANGE':
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            Start: {getDateFromReturnPeriod(filterValueStart)} - End: {getDateFromReturnPeriod(filterValueEnd)}
          </p>
        </>
      );
    default:
      return null;
  }
};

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

export const GL_VS_PR_RECON_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
};

export enum DocumentLevelTabs {
  PURCHASE = 'Purchase',
  GENERALLEDGER = 'General Ledger',
  SALES = 'Sales',
  REVENUE = 'Revenue',
  EXPENSE = 'Expense',
  TDSGL = 'TDS Gl',
  TDSPAYABLEDEDUCTIONS = 'TDS Payable Deductions',
}

export enum DocumentLevelDataKeys {
  PURCHASE = 'PR',
  GENERALLEDGER = 'GL',
  SALES = 'SR',
  TDSPAYABLEDEDUCTIONS = 'TDSPAYABLEDEDUCTIONS',
}

export const GL_RECON_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'DATA_BROWSER',
    },
  },
};

export const getDocumentViewModalProps = ({
  typedSection,
  openTotalDoc,
  documentData,
  handleCloseTotalDoc,
  handleCloseDocData,
  typedReconType,
  reconViewsConfigs,
}: DocumentViewModalPropsParams): ModalProps => {
  const generateTabConfig = ({
    title,
    dataType,
    idempotentKey,
    preFilter,
  }: {
    title: string;
    dataType: string;
    idempotentKey: string;
    preFilter: any;
  }) => ({
    TabTitle: title,
    disabled: false,
    component: (
      <ClearDataBrowser
        dataType={dataType}
        downloadConfig={GL_RECON_DOWNLOAD_CONFIG}
        tenant={DATA_BROWSER_TENANT.GL_STREAM}
        product={DATA_BROWSER_PRODUCT.GL_STREAM}
        idempotentKey={idempotentKey}
        preFilter={preFilter}
        tableConfig={{
          customRenderers: {},
          actionConfig: {},
        }}
      />
    ),
    key: dataType,
  });

  const tabConfig = [
    generateTabConfig({
      title: DocumentLevelTabs.PURCHASE,
      dataType: DocumentLevelKeys.PURCHASE_LINE,
      idempotentKey: DocumentLevelKeys.PURCHASE_LINE,
      preFilter:
        typedSection === SectionType.document
          ? generateDocumentFilters(
              documentData,
              typedReconType || ReconRequestDtoMatchTypeEnum.IndGlVsPr,
              reconViewsConfigs?.getCurrentMatchingResponse()?.payload,
            )
          : extractFiltersForSummaryView(reconViewsConfigs?.getCurrentMatchingResponse()),
    }),
    generateTabConfig({
      title: DocumentLevelTabs.GENERALLEDGER,
      dataType: DocumentLevelKeys.GL,
      idempotentKey: DocumentLevelKeys.GL,
      preFilter:
        typedSection === SectionType.document
          ? generateGLVoucherFilters(documentData, reconViewsConfigs?.getCurrentMatchingResponse()?.payload)
          : extractFiltersForInput(
              reconViewsConfigs?.getCurrentMatchingResponse()?.payload?.lhsDocumentFilter?.filters ?? [],
            ),
    }),
  ];
  console.log({ typedSection, openTotalDoc, documentData });
  console.log(!!openTotalDoc);
  console.log(!!documentData);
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
