import React, { ReactNode } from 'react';
import { get } from 'lodash';

// styles
import * as Styles from '../../Styles.module.scss';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
import { DATA_BROWSER_PRODUCT, DATA_BROWSER_TENANT } from '../../constants';
import {
  extractFiltersForInput,
  extractFiltersForSummaryView,
  generateDocumentFilters,
  generateGLVoucherFilters,
} from '../../utils/reconFilterUtils';
import {
  ReconSection,
  FilterMetaData,
  ResponseCurrentMatchingInfo,
  formatFilterKey,
  ReconRequestDtoMatchTypeEnum,
  ReconStatus,
  ModalProps,
} from '@cleartax/clear-recon-ui-core';

export const ReconHeading = 'Expense GL vs Purchase Register';

export const getExpGlVsPrSections = (): ReconSection[] => [
  {
    name: 'summary',
    key: 1,
    showFilters: false,
    sortable: false,
    label: 'Summary',
    dataBrowserProduct: 'GL_STREAM',
    dataBrowserTenant: 'GL_STREAM',
    dataBrowserIdempotentKey: 'SUMMARY',
    matchingType: 'EXP_GL_VS_PR_MATCHING',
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
    matchingType: 'EXP_GL_VS_PR_MATCHING',
  },
];

const getDateFromReturnPeriod = (returnPeriod: string) => {
  const month = returnPeriod.slice(0, 2);
  const year = returnPeriod.slice(2);
  return `01/${month}/${year}`;
};

export const ExpGLvsPRRenderFilter = (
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

export const EXP_GL_VS_PR_RECON_DOWNLOAD_CONFIG = {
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
              typedReconType || ReconRequestDtoMatchTypeEnum.IndExpGlVsPr,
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
