import React from 'react';

import { Checkbox } from '@cleartax/mint';
import { MaxColumnProps } from '@cleartax/mint/lib/types/MaxTable/types';

import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import {
  ViewColumnOptionsDisplayOrientationEnum,
  ViewColumnOptionsDisplayTypeEnum,
} from 'clients/ingestion-config-service/models/view-column-options';

import CustomRenderer from '../components/CustomRenderer';
import * as Styles from '../components/SummaryTable/SummaryTable.module.scss';
import { TCallbacks, TranslateFunc } from '../types';
import { getSheetLevelConfigs } from './tenantUtils';

export const getCheckboxColumnConfig = (
  selectedRecords: Map<string, DocumentSummaryResponseDTO>,
  onRowSelect: (record: DocumentSummaryResponseDTO) => void,
  areAllRecordsSelected: boolean,
  toggleAllSelection: () => void,
  totalDataLength: number,
): MaxColumnProps<DocumentSummaryResponseDTO> => ({
  title: (
    <Checkbox
      checked={(selectedRecords.size !== 0 && selectedRecords.size === totalDataLength) || areAllRecordsSelected}
      onChange={toggleAllSelection}
      className={Styles['checkbox']}
    />
  ),
  key: 'id',
  dataIndex: 'id',
  align: 'left',
  width: 40,
  fixed: 'left',
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  render: (_value?: string, record?: any) => (
    <Checkbox
      checked={selectedRecords.has(record?.id || '') || areAllRecordsSelected}
      onChange={() => onRowSelect(record)}
      className={Styles['checkbox']}
    />
  ),
});

const COLUMN_ALIGNMENT_MAPPING = {
  [ViewColumnOptionsDisplayOrientationEnum.Left]: 'left',
  [ViewColumnOptionsDisplayOrientationEnum.Right]: 'right',
};

export const getColumnList = (
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName: string,
  setRowRef: (ele: HTMLElement | null, isTop: boolean) => void,
  showSelection: boolean,
  selectedRecords: Map<string, DocumentSummaryResponseDTO>,
  onRowSelect: (record: DocumentSummaryResponseDTO) => void,
  areAllRecordsSelected: boolean,
  toggleAllSelection: () => void,
  totalDataLength: number,
  t: TranslateFunc,
  interactionCallbacks?: TCallbacks,
  refetchData?: () => void,
): MaxColumnProps<DocumentSummaryResponseDTO>[] => {
  const ingestionSheetConfigs = getSheetLevelConfigs(tenantConfig, templateType, sheetName);
  const ingestionColumnConfigs = ingestionSheetConfigs?.viewColumnOptions || [];

  const columnConfig: MaxColumnProps<DocumentSummaryResponseDTO>[] = [];

  if (showSelection) {
    const checkboxColumn = getCheckboxColumnConfig(
      selectedRecords,
      onRowSelect,
      areAllRecordsSelected,
      toggleAllSelection,
      totalDataLength,
    );
    columnConfig.push(checkboxColumn);
  }

  ingestionColumnConfigs.forEach((column) => {
    columnConfig.push({
      title: t(column.userField || '', column.userField || '')?.toUpperCase(),
      dataIndex: ['rowData', column.ctField || ''],
      key: column.ctField || '',
      fixed: column?.rendererProps?.fixed,
      width: column.minWidth || 150,
      align:
        COLUMN_ALIGNMENT_MAPPING[column?.displayOrientation || ViewColumnOptionsDisplayOrientationEnum.Left] || 'left',
      render: (value: string, record: DocumentSummaryResponseDTO, index: number) => {
        return (
          <CustomRenderer
            value={value}
            record={record}
            columnConfig={column}
            index={index}
            setRowRef={setRowRef}
            interactionCallbacks={interactionCallbacks}
            templateType={templateType}
            refetchData={refetchData}
            totalDataLength={totalDataLength}
          />
        );
      },
    } as MaxColumnProps<DocumentSummaryResponseDTO>);
  });

  return columnConfig;
};
