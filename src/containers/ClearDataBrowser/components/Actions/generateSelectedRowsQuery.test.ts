import { generateSelectedRowsQuery } from './generateSelectedRowsQuery';
import { RowData } from '../tables/VirtualTable/types';

describe('generateSelectedRowsQuery', () => {
  it('should return an empty array when allRowsSelected is true', () => {
    const selectedRows: RowData[] = [
      { original: { _id: '1', name: 'Row 1' } },
      { original: { _id: '2', name: 'Row 2' } },
      { original: { _id: '3', name: 'Row 3' } },
    ];
    const allRowsSelected = true;
    const result = generateSelectedRowsQuery(selectedRows, allRowsSelected);
    expect(result).toEqual([]);
  });

  it('should return an array of _id when allRowsSelected is false', () => {
    const selectedRows: RowData[] = [
      { original: { _id: '1', name: 'Row 1' } },
      { original: { _id: '2', name: 'Row 2' } },
      { original: { _id: '3', name: 'Row 3' } },
    ];
    const allRowsSelected = false;
    const result = generateSelectedRowsQuery(selectedRows, allRowsSelected);
    expect(result).toEqual(['1', '2', '3']);
  });

  it('should handle rows with missing _id gracefully', () => {
    const selectedRows: RowData[] = [
      { original: { _id: '1', name: 'Row 1' } },
      { original: { name: 'Row 2' } }, // Missing _id
      { original: { _id: '3', name: 'Row 3' } },
    ];
    const allRowsSelected = false;
    const result = generateSelectedRowsQuery(selectedRows, allRowsSelected);
    expect(result).toEqual(['1', '3']);
  });

  it('should handle rows with undefined original gracefully', () => {
    const selectedRows: RowData[] = [
      { original: { _id: '1', name: 'Row 1' } },
      { original: undefined }, // Undefined original
      { original: { _id: '3', name: 'Row 3' } },
    ];
    const allRowsSelected = false;
    const result = generateSelectedRowsQuery(selectedRows, allRowsSelected);
    expect(result).toEqual(['1', '3']);
  });

  it('should handle an empty selectedRows array', () => {
    const selectedRows: RowData[] = [];
    const allRowsSelected = false;
    const result = generateSelectedRowsQuery(selectedRows, allRowsSelected);
    expect(result).toEqual([]);
  });
});
