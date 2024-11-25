import { createOrderByRequest } from './orderBy';
import { SortingState } from '@tanstack/react-table';
import { Clause } from 'containers/ClearDataBrowser/types/Clause';
import { Field } from 'containers/ClearDataBrowser/types/Field';
import { Direction } from 'containers/ClearDataBrowser/types/Direction';

describe('createOrderByRequest', () => {
  it('should return null when sorting is an empty array', () => {
    const sorting: SortingState = [];
    const result = createOrderByRequest(sorting);
    expect(result).toBeNull();
  });

  it('should return an array of OrderByClause when sorting contains one object', () => {
    const sorting: SortingState = [{ id: 'column1', desc: false }];
    const result = createOrderByRequest(sorting);
    expect(result).toEqual([
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.ASC,
      },
    ]);
  });

  it('should return an array of OrderByClause when sorting contains multiple objects', () => {
    const sorting: SortingState = [
      { id: 'column1', desc: false },
      { id: 'column2', desc: true },
    ];
    const result = createOrderByRequest(sorting);
    expect(result).toEqual([
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.ASC,
      },
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column2',
        },
        direction: Direction.DESC,
      },
    ]);
  });

  it('should handle sorting objects with desc set to true', () => {
    const sorting: SortingState = [{ id: 'column1', desc: true }];
    const result = createOrderByRequest(sorting);
    expect(result).toEqual([
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.DESC,
      },
    ]);
  });

  it('should handle sorting objects with desc set to false', () => {
    const sorting: SortingState = [{ id: 'column1', desc: false }];
    const result = createOrderByRequest(sorting);
    expect(result).toEqual([
      {
        clause: Clause.ORDER_BY,
        field: {
          type: Field.COLUMN,
          columnName: 'column1',
        },
        direction: Direction.ASC,
      },
    ]);
  });
});
