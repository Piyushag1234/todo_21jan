import { SelectedFiltersV2 } from '@cleartax/mint';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { opDisplayName, opIsUnary } from 'components/Filter/filterExp';
import { FilterInterface } from 'components/Filter/types';
import * as React from 'react';
import * as Styles from './AppliedFilterStyles.module.scss';
const DELIMITER = ',';
const MAX_DISPLAYED_FILTERS = 3;

export const AppliedFilters: React.FC<{
  filters?: FilterInterface[];
  columnSchema: any;
  onFilterClear: () => void;
}> = ({ filters, columnSchema, onFilterClear }) => {
  const appliedFilters = React.useMemo(() => {
    if (filters) {
      return filters.map((item, index) => {
        return {
          identifier: `${index}`,
          name: columnSchema[item.lhs.columnName]?.displayName ?? item.lhs.columnName,
          value: getAppliedFilterValue(item, item.lhs.type),
          closable: false,
        };
      });
    }
    return [];
  }, [columnSchema, filters]);

  return (
    <SelectedFiltersV2
      className={Styles['applied-filter-container']}
      size='sm'
      closable={false}
      filtersApplied={appliedFilters}
      showClearAll={false}
      onClearAllClick={onFilterClear}
    />
  );
};

const getAppliedFilterValue = (item: FilterInterface, type: FieldDataTypeEnum): string => {
  const comparisonOpDisplay = opDisplayName(item.comparisonOp as any);
  const filterValue = getFilterValue(item, type);
  return `${comparisonOpDisplay} ${filterValue}`;
};

const getFilterValue = (item: FilterInterface, type: FieldDataTypeEnum): string => {
  if (opIsUnary(item.comparisonOp)) {
    return '';
  }

  const rhsValue = item?.rhs?.value ?? '';
  // Move this check to CreateFilterCOnfig
  const rhsValuesAsString = typeof rhsValue == 'number' ? `${rhsValue}` : rhsValue;
  // if ([FieldDataTypeEnum.BigDecimal, FieldDataTypeEnum.Decimal, FieldDataTypeEnum.Integer].includes(type)) {
  //   return rhsValue;
  // }
  return rhsValuesAsString.includes(DELIMITER) ? formatDelimitedValue(rhsValue) : rhsValue;
};

const formatDelimitedValue = (value: string): string => {
  const filters = value.split(DELIMITER);
  if (filters.length <= MAX_DISPLAYED_FILTERS) {
    return value;
  }

  const displayedFilters = filters.slice(0, MAX_DISPLAYED_FILTERS).join(DELIMITER);
  const remainingCount = filters.length - MAX_DISPLAYED_FILTERS;
  return `${displayedFilters} and ${remainingCount} More`;
};
