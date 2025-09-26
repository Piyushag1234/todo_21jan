import {
  CurrentMatchingInfo,
  FilterMetaData,
  ReconRequestDtoMatchTypeEnum,
  ResponseCurrentMatchingInfo,
} from '@cleartax/clear-recon-ui-core';
import { dropdownOptionType } from '@cleartax/mint';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import moment from 'moment';
import { getPanDetailsForGstinNodeIds } from './business';
import { RETURN_PERIOD_FORMAT } from '@cleartax/clear-fe-util';

const DATE_FORMAT = 'YYYY-MM-DDTHH:mm:ss';
const FilterKeys = {
  NODE_ID: 'gstin_node_id',
  SOURCE_SYSTEM: 'sourcesystem',
  STATUS: 'status',
  RETURN_PERIOD: 'returnPeriod',
};

const CompositeKeys = {
  KEY_GL: 'composite_key_GL',
  KEY_SR: 'document_number_SR',
  KEY_PR: 'document_number_PR',
  KEY_AD: 'document_number_ad_GL',
  KEY_MAD: 'document_number_mad_GL',
};

const getCompositeKeyByReconType = (reconType: ReconRequestDtoMatchTypeEnum): string => {
  switch (reconType) {
    case ReconRequestDtoMatchTypeEnum.IndGlVsPr:
    case ReconRequestDtoMatchTypeEnum.IndExpGlVsPr:
      return CompositeKeys.KEY_PR;
    case ReconRequestDtoMatchTypeEnum.IndGlVsSr:
    case ReconRequestDtoMatchTypeEnum.IndRevGlVsSr:
      return CompositeKeys.KEY_SR;
    default:
      console.error(`Composite key not configured for recon Type: ${reconType}`);
      return '';
  }
};

export const getExpenseGLCompositeKey = (
  rowData: any,
  reconType: ReconRequestDtoMatchTypeEnum,
  matchingInfo?: CurrentMatchingInfo,
): any[] => {
  let compositeKey = getCompositeKeyByReconType(reconType);
  if (rowData?.clickedColumnId) {
    if (rowData.clickedColumnId === 'document_number_ad_GL') {
      compositeKey = CompositeKeys.KEY_AD;
    } else if (rowData.clickedColumnId === 'document_number_mad_GL') {
      compositeKey = CompositeKeys.KEY_MAD;
    }
  }

  return [
    ...generateVoucherKeyFilter(getCompositeKeyValue(rowData, compositeKey)),
    ...generateSummaryFilters(rowData, matchingInfo),
  ];
};

const getMonthAndYearFromReturnPeriod = (period: string): { month: number; year: number } => {
  const month = parseInt(period.slice(0, 2));
  const year = parseInt(period.slice(2));
  return { month, year };
};

const generateMonthRange = (start: string, end: string): string[] => {
  if (!start || !end) return [];

  const { month: startMonth, year: startYear } = getMonthAndYearFromReturnPeriod(start);
  const { month: endMonth, year: endYear } = getMonthAndYearFromReturnPeriod(end);
  const months = [];

  let [currentMonth, currentYear] = [startMonth, startYear];
  while (currentYear < endYear || (currentYear === endYear && currentMonth <= endMonth)) {
    months.push(`${String(currentMonth).padStart(2, '0')}${currentYear}`);
    currentMonth = currentMonth === 12 ? 1 : currentMonth + 1;
    if (currentMonth === 1) currentYear++;
  }

  return months;
};

const createFilter = (key: string, type: string, operator: string, value: string | string[], logicOp = 'AND') =>
  ClearDataBrowserUtils.createFilterConfig(
    key,
    type,
    operator,
    Array.isArray(value) ? value.join(',') : value,
    logicOp,
    { isMatchingCase: true },
  );

const mapToDataBrowserFilters = (filters: FilterMetaData[]): any[] => {
  return filters.flatMap((filter) => {
    const filterKey = filter.filterKey || '';
    const filterValues = Array.isArray(filter.filterValues) ? filter.filterValues.join(',') : filter.filterValues;

    if (filter.filterType === 'EXACT_MATCH' || filter.filterType === 'TEXT' || filter.filterType === 'MULTISELECT') {
      return [createFilter(filterKey, 'STRING', Array.isArray(filter.filterValues) ? 'IN' : 'EQ', filterValues ?? [])];
    } else if (filter.filterType === 'DATE_RANGE') {
      return [
        filter.filterValueStart &&
          createFilter(filterKey, 'DATE', 'GTE', moment(filter.filterValueStart).format(DATE_FORMAT)),
        filter.filterValueEnd &&
          createFilter(filterKey, 'DATE', 'LTE', moment(filter.filterValueEnd).format(DATE_FORMAT)),
      ].filter(Boolean);
    } else if (filter.filterType === 'RETURN_PERIOD_RANGE') {
      return [
        createFilter(
          filterKey,
          'STRING',
          'IN',
          generateMonthRange(filter.filterValueStart ?? '', filter.filterValueEnd ?? ''),
        ),
      ];
    }
    return [];
  });
};

export const extractFiltersForInput = (filters: FilterMetaData[]): any[] => {
  return mapToDataBrowserFilters(filters);
};

export const extractFiltersForSummaryView = (response?: ResponseCurrentMatchingInfo): any[] => {
  const filters = response?.payload?.rhsDocumentFilter?.filters?.map((filter) => ({
    ...filter,
    filterKey: filter.filterKey === 'gstinNodeId' ? FilterKeys.NODE_ID : filter.filterKey,
  }));
  return mapToDataBrowserFilters(filters ?? []);
};

export const extractFiltersForSummaryViewInNewRecons = (response?: CurrentMatchingInfo): any[] => {
  const filters = response?.rhsDocumentFilter?.filters?.map((filter) => ({
    ...filter,
    filterKey: filter.filterKey === 'gstinNodeId' ? FilterKeys.NODE_ID : filter.filterKey,
  }));
  return mapToDataBrowserFilters(filters ?? []);
};

export const generateDocumentFilters = (
  rowData: any,
  reconType: ReconRequestDtoMatchTypeEnum,
  matchingInfo?: CurrentMatchingInfo,
): any[] => {
  const compositeKey = getCompositeKeyByReconType(reconType);

  return [
    ...generateVoucherKeyFilter(getCompositeKeyValue(rowData, compositeKey)),
    ...generateSummaryFilters(rowData, matchingInfo),
    ...generateDocumentNumberFilter(rowData, reconType),
  ];
};

export const generateStatusCancelledFilters = () => {
  return [createFilter(FilterKeys.STATUS, 'STRING', 'NE', 'CANCELLED')];
};

const generateSummaryFilters = (rowData: any, matchingInfo?: CurrentMatchingInfo): any[] => {
  const rhsFilters = matchingInfo?.rhsDocumentFilter?.filters ?? [];
  const rowDataGstinNodeId = rowData?.gstin_node_id;
  const rowDataReturnPeriod = rowData?.return_period;
  const nodeIdFilterValues = rowDataGstinNodeId
    ? [rowDataGstinNodeId]
    : rhsFilters.find((filter) => filter.filterKey === 'gstinNodeId')?.filterValues ?? [];
  return nodeIdFilterValues?.length || Boolean(rowDataReturnPeriod)
    ? [
        ...(nodeIdFilterValues?.length ? [createFilter(FilterKeys.NODE_ID, 'STRING', 'IN', nodeIdFilterValues)] : []),
        ...(Boolean(rowDataReturnPeriod)
          ? [createFilter(FilterKeys.RETURN_PERIOD, 'STRING', 'IN', rowDataReturnPeriod)]
          : []),
      ]
    : [];
};

const generateVoucherKeyFilter = (compositeKeyValue: string): any[] => {
  return [createFilter('voucherNumber', 'STRING', 'IN', compositeKeyValue)];
};

const generateDocumentNumberFilter = (rowData: any, reconType: ReconRequestDtoMatchTypeEnum) => {
  let docNumberValues;
  switch (reconType) {
    case ReconRequestDtoMatchTypeEnum.IndGlVsPr:
    case ReconRequestDtoMatchTypeEnum.IndExpGlVsPr:
      docNumberValues = rowData?.purchase_doc_number;
      break;
    case ReconRequestDtoMatchTypeEnum.IndGlVsSr:
    case ReconRequestDtoMatchTypeEnum.IndRevGlVsSr:
      docNumberValues = rowData?.sales_doc_number;
      break;
  }

  const filterValues = docNumberValues
    ?.split(' | ')
    .map((item: string) => item.trim())
    .filter(Boolean);

  return [createFilter('documentNumber', 'STRING', 'IN', filterValues)];
};

const getCompositeKeyValue = (rowData: any, compositeKey: string): string => {
  return rowData?.[compositeKey] ?? '';
};

export const generateGLVoucherFilters = (rowData: any, matchingInfo?: CurrentMatchingInfo): any[] => {
  const { documentNumber, fiscalYear, companyCodes } = extractVoucherAttributes(rowData, matchingInfo);

  return [
    createFilter('accountingdocumentnumber', 'STRING', 'IN', documentNumber),
    createFilter('companycode', 'STRING', 'IN', companyCodes),
    createFilter('fiscalyear', 'STRING', 'EQ', fiscalYear),
  ];
};

export const generateExpGLVoucherFilters = (rowData: any, matchingInfo?: CurrentMatchingInfo): any[] => {
  const { documentNumber, companyCodes } = extractVoucherAttributes(rowData, matchingInfo);

  const filters = [
    createFilter('accountingdocumentnumber', 'STRING', 'IN', documentNumber),
    createFilter('companycode', 'STRING', 'IN', companyCodes),
  ];

  return filters;
};

const extractVoucherAttributes = (rowData: any, matchingInfo?: CurrentMatchingInfo) => {
  let documentNumber;
  if (rowData?.clickedColumnId) {
    switch (rowData.clickedColumnId) {
      case 'document_number_ad_GL':
        documentNumber = rowData?.document_number_ad_GL;
        break;
      case 'document_number_mad_GL':
        documentNumber = rowData?.document_number_mad_GL;
        break;
      case 'document_number_GL':
        documentNumber = rowData?.document_number_GL;
        break;
      case 'document_number_PR':
        documentNumber = rowData?.document_number_PR;
        break;
      case 'document_number_SR':
        documentNumber = rowData?.document_number_SR;
        break;
      default:
        documentNumber =
          rowData?.document_number_GL ||
          rowData?.document_number_PR ||
          rowData?.document_number_SR ||
          rowData?.document_number_ad_GL ||
          rowData?.document_number_mad_GL;
    }
  } else {
    documentNumber =
      rowData?.document_number_GL ||
      rowData?.document_number_PR ||
      rowData?.document_number_SR ||
      rowData?.document_number_ad_GL ||
      rowData?.document_number_mad_GL;
  }

  const fiscalYear = rowData?.fiscal_year_GL || rowData?.fiscal_year_PR || rowData?.fiscal_year_SR;
  const companyCodes =
    matchingInfo?.lhsDocumentFilter?.filters?.find((filter) => filter.filterKey === 'companycode')?.filterValues ?? [];
  return { documentNumber, fiscalYear, companyCodes };
};

export const getSelectedPan = (
  filterGstinNodeKey: string,
  indBusinessList: Record<string, dropdownOptionType> | undefined,
  rhsDocumentFilterFromCurrentMatching?: FilterMetaData[],
): dropdownOptionType | undefined => {
  const preselectedGstins =
    rhsDocumentFilterFromCurrentMatching?.find((filter) => filter?.filterKey === filterGstinNodeKey)?.filterValues ||
    [];

  return getPanDetailsForGstinNodeIds(preselectedGstins, indBusinessList);
};

export const extractGstinNodeIds = (preFilter: any[]): string => {
  let gstinNodeIds = '';

  if (preFilter && Array.isArray(preFilter)) {
    const gstinFilter = preFilter.find((filter) => filter.lhs?.columnName === 'gstin_node_id');
    if (gstinFilter?.rhs?.value) {
      gstinNodeIds = gstinFilter.rhs.value;
    }
  }

  return gstinNodeIds;
};
