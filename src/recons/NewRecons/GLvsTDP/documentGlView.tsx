import React from 'react';
import { get } from 'lodash';

// types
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
  extractFiltersForSummaryViewInNewRecons,
} from '@/recons/config/utils/reconFilterUtils';

import { DocumentLevelKeys, SectionType } from '@/recons/config/types';
import { ReconRequestDtoMatchTypeEnum } from '@/clients/recon-ultimatum';

// components
const ClearDataBrowser = React.lazy(() => import('clear-data-viewer-remote/ClearDataBrowser'));

// custom renderers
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
}: DocumentViewModalPropsParams): any => {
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
      dataType: isPurchaseTrinoEnabled ? DocumentLevelKeys.PURCHASE_LINE_TRINO : DocumentLevelKeys.PURCHASE_LINE,
      idempotentKey: DocumentLevelKeys.PURCHASE_LINE,
      preFilter:
        typedSection === SectionType.document
          ? generateDocumentFilters(
              documentData,
              typedReconType || ReconRequestDtoMatchTypeEnum.IndGlVsTdp,
              currentMatchingInfo,
            )
          : extractFiltersForSummaryViewInNewRecons(currentMatchingInfo),
    }),
    generateTabConfig({
      title: DocumentLevelTabs.GENERALLEDGER,
      dataType: DocumentLevelKeys.GL,
      idempotentKey: DocumentLevelKeys.GL,
      preFilter:
        typedSection === SectionType.document
          ? generateGLVoucherFilters(documentData, currentMatchingInfo)
          : extractFiltersForInput(currentMatchingInfo?.lhsDocumentFilter?.filters ?? []),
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
