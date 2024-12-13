import React, { ReactNode } from 'react';
import { get } from 'lodash';

// styles
import * as Styles from '../../Styles.module.scss';

// types
import { DocumentViewModalPropsParams, DocumentLevelKeys, SectionType } from '../../types';

// utils
import {
  extractFiltersForInput,
  extractFiltersForSummaryView,
  generateDocumentFilters,
  generateGLVoucherFilters,
} from '../../utils/reconFilterUtils';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
import { DATA_BROWSER_PRODUCT, DATA_BROWSER_TENANT } from '../../constants';
import {
  ReconSection,
  FilterMetaData,
  ResponseCurrentMatchingInfo,
  formatFilterKey,
  ReconRequestDtoMatchTypeEnum,
  ReconStatus,
  ModalProps,
} from '@cleartax/clear-recon-ui-core';

export const ReconHeading = 'TDS Payable GL vs TDS deductions';

export const getGlVsPTdpSections = (): ReconSection[] => [
  {
    name: 'summary',
    key: 1,
    showFilters: false,
    sortable: false,
    label: 'Summary',
    dataBrowserProduct: 'GL_STREAM',
    dataBrowserTenant: 'GL_STREAM',
    dataBrowserIdempotentKey: 'SUMMARY',
    matchingType: 'GL_VS_TDP_MATCHING',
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
    matchingType: 'GL_VS_TDP_MATCHING',
  },
];

export const GLvsTDPRenderFilter = (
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
    case 'RETURN_PERIOD_RANGE':
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            Start: {new Date(filterValueStart).toLocaleDateString('en-GB')} - End:{' '}
            {new Date(filterValueEnd).toLocaleDateString('en-GB')}
          </p>
        </>
      );
    default:
      return null;
  }
};

export const GLvsTDPFilterText = new Map([
  [
    ReconRequestDtoMatchTypeEnum.IndGlVsTdp,
    [
      {
        displayName: 'TDS GL',
        filter: 'lhsDocumentFilter',
      },
      {
        displayName: 'TDS Payable Deductions',
        filter: 'rhsDocumentFilter',
      },
    ],
  ],
]);

export const GlVsTdpReconStatusList: ReconStatus[] = [
  {
    status: 'Exact Match',
    variant: 'success',
    description:
      'Same voucher is present in both TDS Payable GL and TDS Payable deductions and have the same TDS amount',
    subStatus: [],
  },
  {
    status: 'Mismatch',
    variant: 'warning',
    description: 'Same voucher is present in both TDS Payable GL and TDS Payable deductions but the TDS amount differs',
    subStatus: [],
  },
  {
    status: 'Missing in TDS Payable GL',
    variant: 'critical',
    description: 'Vouchers present in TDS Payable deductions but missing in TDS Payable GL',
    subStatus: [],
  },
  {
    status: 'Missing in TDS Payable deductions',
    variant: 'critical',
    description: 'Vouchers present in TDS Payable GL but missing in TDS payable deductions',
    subStatus: [],
  },
];

export const GL_VS_TDP_RECON_DOWNLOAD_CONFIG = {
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
              typedReconType || ReconRequestDtoMatchTypeEnum.IndGlVsTdp,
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
