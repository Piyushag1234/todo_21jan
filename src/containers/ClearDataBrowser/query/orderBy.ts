import { SortingState } from '@tanstack/react-table';
import { OrderByClause } from './types';
import { Clause } from 'containers/ClearDataBrowser/types/Clause';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { Direction } from 'containers/ClearDataBrowser/types/Direction';
import { OrderBy, OrderByDirectionEnum } from '@/clients/data-browser-api';

export const createOrderByRequest = (sorting: SortingState): OrderByClause[] | null => {
  if (sorting?.length === 0) {
    return null;
  }

  return sorting.map((sort) => ({
    clause: Clause.ORDER_BY,
    field: {
      type: Field.COLUMN,
      columnName: sort.id,
    },
    direction: sort.desc ? Direction.DESC : Direction.ASC,
  }));
};


export const createSortingState = (orderByClause: OrderBy[] | undefined): SortingState => {
  if (!orderByClause || orderByClause.length === 0) {
    return [];
  }

  return orderByClause.map((clause) => ({
    id: clause?.field?.alias || '',
    desc: clause?.direction === OrderByDirectionEnum.Desc,
  }));
};