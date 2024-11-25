import { FilterTypes, DATE_FORMATS } from '@cleartax/mint';
import { FilterConfigType, FilterObjectType, FitlerStateType } from '@cleartax/mint/lib/types/FilterSidebar/types';
import { filters } from '@cleartax/mint/lib/types/SelectedFiltersV2/types';
import dayjs from 'dayjs';

import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import {
  FilterMetaData,
  FilterMetaDataFilterSubTypeEnum,
  FilterMetaDataFilterTypeEnum,
} from 'clients/clear-harvester/models/filter-meta-data';
import {
  FilterConfigDto,
  FilterConfigDtoFilterTypeEnum,
} from 'clients/ingestion-config-service/models/filter-config-dto';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';
import { DATE_FORMAT_DDMMYYYY, DATE_FORMAT_YYYYMMDD } from 'constants/dates';

import { TranslateFunc } from '../types';
import { getSheetLevelConfigs } from './tenantUtils';

const FILTER_TYPE_MAPPING: Partial<Record<FilterConfigDtoFilterTypeEnum, FilterTypes>> = {
  [FilterConfigDtoFilterTypeEnum.ExactMatch]: FilterTypes.SEARCH,
  [FilterConfigDtoFilterTypeEnum.DateRange]: FilterTypes.DATE_RANGE,
  [FilterConfigDtoFilterTypeEnum.Checkbox]: FilterTypes.CHECKBOX,
};

const getFilterConfig = (filter: FilterConfigDto, t: TranslateFunc) => {
  switch (filter.filterType) {
    case FilterConfigDtoFilterTypeEnum.Checkbox:
      return {
        options: filter?.optionList?.map((option) => ({
          label: t(option, option),
          value: option,
          checked: false,
        })),
      };
    case FilterConfigDtoFilterTypeEnum.DateRange:
      return {
        disabled: false,
        format: DATE_FORMATS.DDMMYY,
      };
    default:
      return {};
  }
};

export const getFilterList = (
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName: string,
  t: TranslateFunc,
): FilterConfigType[] => {
  const ingestionSheetConfigs = getSheetLevelConfigs(tenantConfig, templateType, sheetName);
  const tenantFilterConfig = ingestionSheetConfigs?.viewDataFilters || [];

  const filterConfig = (tenantFilterConfig || []).reduce((result: FilterConfigType[], filter) => {
    const { filterKey, filterLabel, filterType, hideFromUI = false } = filter;
    if (!hideFromUI)
      result.push({
        type: (filterType ? FILTER_TYPE_MAPPING[filterType] || filterType : filterType) as FilterTypes,
        label: t(filterLabel || '', filterLabel || ''),
        defaultIdentifier: filterKey || '',
        collapsable: filterType === FilterConfigDtoFilterTypeEnum.Checkbox,
        filterConfig: getFilterConfig(filter, t),
        side: filterType === FilterConfigDtoFilterTypeEnum.DateRange ? 'lhs_rhs' : undefined,
        subCategories: [],
      });
    return result;
  }, []);

  return filterConfig;
};

const convertToArray = (input: string | undefined): string[] | undefined => {
  return input?.split(',').map((value) => value.trim());
};

export const getFilterMetaData = (filterState: FilterObjectType): FilterMetaData => {
  switch (filterState.filterType) {
    case FilterTypes.DATE_RANGE:
      return {
        filterValueStart: filterState.min
          ? dayjs(filterState.min?.toString(), DATE_FORMATS.YYYYMMDD).format(DATE_FORMAT_DDMMYYYY)
          : '',
        filterValueEnd: filterState.max
          ? dayjs(filterState.max?.toString(), DATE_FORMATS.YYYYMMDD).format(DATE_FORMAT_DDMMYYYY)
          : '',
        filterType: FilterMetaDataFilterTypeEnum.DateRange,
      };
    case FilterTypes.CHECKBOX:
      return { filterValues: filterState.values, filterType: FilterMetaDataFilterTypeEnum.ExactMatch };
    case FilterTypes.DATE:
      return {
        filterValue: filterState.value,
        filterType: FilterMetaDataFilterTypeEnum.Amount,
        filterSubType: FilterMetaDataFilterSubTypeEnum.ExactMatch,
      };
    default: {
      const filterValueArray = convertToArray(filterState.value);
      return { filterValues: filterValueArray, filterType: FilterMetaDataFilterTypeEnum.ExactMatch };
    }
  }
};

export const getFilterPayload = (
  filterState: FitlerStateType,
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName?: string,
): FilterMetaData[] => {
  const ingestionSheetConfigs = getSheetLevelConfigs(tenantConfig, templateType, sheetName);
  const tenantFilterConfig = ingestionSheetConfigs?.viewDataFilters || [];

  return tenantFilterConfig.reduce((result: FilterMetaData[], filter) => {
    if (filterState[filter?.filterKey || '']) {
      result.push({
        filterKey: filter.filterKey || '',
        ...getFilterMetaData(filterState[filter.filterKey || '']),
      });
      return result;
    }
    return result;
  }, []);
};

export const getAppliedFilterValue = (filterKey: string, filter: FilterObjectType): string | undefined => {
  if (filter.filterType === FilterTypes.SEARCH && filterKey === 'groupId') return dayjs().format(DATE_FORMAT_DDMMYYYY);

  switch (filter.filterType) {
    case FilterTypes.DATE_RANGE:
      return `${dayjs(filter.min, DATE_FORMAT_YYYYMMDD).format(DATE_FORMAT_DDMMYYYY)} - ${dayjs(filter.max).format(
        DATE_FORMAT_DDMMYYYY,
      )}`;
    case FilterTypes.CHECKBOX:
      return filter.values?.join(', ');
    default:
      return filter.value;
  }
};

export const getAppliedFilters = (
  filterState: FitlerStateType,
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName: string,
  t: TranslateFunc,
): filters[] => {
  const ingestionSheetConfigs = getSheetLevelConfigs(tenantConfig, templateType, sheetName);
  const tenantFilterConfig = ingestionSheetConfigs?.viewDataFilters || [];

  return tenantFilterConfig.reduce((result: filters[], filter) => {
    if (filterState[filter?.filterKey || ''] && !filter?.hideFromUI) {
      result.push({
        identifier: filter.filterKey || '',
        name: t(filter.filterLabel || '', filter.filterLabel || ''),
        value: getAppliedFilterValue(filter.filterKey || '', filterState[filter.filterKey || '']) || '',
      });
      return result;
    }
    return result;
  }, []);
};

export const getIfMandatoryFilterApplied = (filterState: FitlerStateType, notClosableFilters?: string[]): boolean => {
  //This method will return true if any of the mandatory filters are applied
  return Object.keys(filterState).some((item) => (notClosableFilters || []).includes(item));
};
