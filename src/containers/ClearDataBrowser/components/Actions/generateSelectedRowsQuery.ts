import * as Sentry from '@sentry/browser';
import { RowData } from '../tables/VirtualTable/types';
import { log } from 'containers/ClearDataBrowser/utils/logUtils';

export const generateSelectedRowsQuery = (
  selectedRows: RowData[],
  allRowsSelected: boolean,
  uniqueColumnKey = '_id',
): string[] => {
  if (allRowsSelected) {
    return [];
  }

  return selectedRows.reduce<string[]>((acc, row) => {
    const id = (row.original as any)?.[uniqueColumnKey];
    if (!id) {
      Sentry.captureException(`Missing ${uniqueColumnKey} for row: ${JSON.stringify(row.original)}`);
      log(`Missing ${uniqueColumnKey} for row: ${JSON.stringify(row.original)}`);
    } else if (typeof id === 'string') {
      acc.push(id);
    }
    return acc;
  }, []);
};
