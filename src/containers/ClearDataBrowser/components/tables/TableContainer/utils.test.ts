import { RowSelectionConfig } from './types';
import {
  getColumnRelativeDepth,
  getCommonPinningStyles,
  getHeaderRowSpan,
  getUniqueColumnKeyForRowSelection,
} from './utils';
import { Column, Header } from '@tanstack/react-table';

describe('getCommonPinningStyles', () => {
  const mockColumn = {
    getIsPinned: jest.fn(),
    getIsLastColumn: jest.fn(),
    getIsFirstColumn: jest.fn(),
    getStart: jest.fn(),
    getAfter: jest.fn(),
    getSize: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return styles for the last left pinned column', () => {
    mockColumn.getIsPinned.mockReturnValue('left');
    mockColumn.getIsLastColumn.mockReturnValue(true);
    mockColumn.getStart.mockReturnValue(100);
    mockColumn.getSize.mockReturnValue(150);

    const result = getCommonPinningStyles(mockColumn as unknown as Column<any>);

    expect(result).toEqual({
      boxShadow: '-4px 0 4px -4px gray inset',
      left: '100px',
      right: undefined,
      position: 'sticky',
      width: 150,
      zIndex: 1,
    });
  });

  it('should return styles for the first right pinned column', () => {
    mockColumn.getIsPinned.mockReturnValue('right');
    mockColumn.getIsFirstColumn.mockReturnValue(true);
    mockColumn.getAfter.mockReturnValue(200);
    mockColumn.getSize.mockReturnValue(150);

    const result = getCommonPinningStyles(mockColumn as unknown as Column<any>);

    expect(result).toEqual({
      boxShadow: '4px 0 4px -4px gray inset',
      left: undefined,
      right: '200px',
      position: 'sticky',
      width: 150,
      zIndex: 1,
    });
  });

  it('should return styles for a non-pinned column', () => {
    mockColumn.getIsPinned.mockReturnValue(false);
    mockColumn.getSize.mockReturnValue(150);

    const result = getCommonPinningStyles(mockColumn as unknown as Column<any>);

    expect(result).toEqual({
      boxShadow: undefined,
      left: undefined,
      right: undefined,
      position: 'relative',
      width: 150,
      zIndex: 0,
    });
  });
});

describe('getColumnRelativeDepth', () => {
  it('should calculate relative depth', () => {
    const mockHeader = { depth: 3, column: { depth: 1 } };

    const result = getColumnRelativeDepth(mockHeader as unknown as Header<any, unknown>);

    expect(result).toBe(2);
  });
});

describe('getHeaderRowSpan', () => {
  it('should return row span when header is not a placeholder', () => {
    const mockHeader = { isPlaceholder: false };

    const result = getHeaderRowSpan(mockHeader as unknown as Header<any, unknown>);

    expect(result).toBe(1);
  });

  it('should calculate row span for placeholder header', () => {
    const mockHeader = {
      isPlaceholder: true,
      depth: 1,
      getLeafHeaders: jest.fn().mockReturnValue([{ depth: 4 }]),
    };

    const result = getHeaderRowSpan(mockHeader as unknown as Header<any, unknown>);

    expect(result).toBe(3);
  });
});

describe('getUniqueColumnKeyForRowSelection', () => {
  it('should return undefined when rowSelectionConfig is undefined', () => {
    const result = getUniqueColumnKeyForRowSelection(undefined);
    expect(result).toBeUndefined();
  });

  it('should return the uniqueColumnKey from rowSelectionConfig', () => {
    const rowSelectionConfig: RowSelectionConfig = {
      uniqueColumnKey: 'customKey',
      showRowSelection: false,
      showSelectAll: false,
      checkboxClassName: 'checkbox',
    };
    const result = getUniqueColumnKeyForRowSelection(rowSelectionConfig);
    expect(result).toBe('customKey');
  });

  it('should return the default uniqueColumnKey when not provided in rowSelectionConfig', () => {
    const rowSelectionConfig: RowSelectionConfig = {
      showRowSelection: false,
      showSelectAll: false,
      checkboxClassName: 'checkbox',
    };
    const result = getUniqueColumnKeyForRowSelection(rowSelectionConfig);
    expect(result).toBe('_id');
  });
});
