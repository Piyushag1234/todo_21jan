import { ColumnDef, Table } from '@tanstack/react-table';
import RowCheckbox from '../components/Checkbox';
import React, { Dispatch, SetStateAction, useEffect } from 'react';
import * as Styles from '../styles/DataBrowserTableStyles.module.scss';
import { useDataBrowserTableState } from '../state';
import { TableActions } from '../state/actions';
import { Actions } from '../state/types';
import { FieldColumnConfig } from './tableConfigUtils';
import { RowSelectionConfig } from '../components/tables/TableContainer/types';
import { getUniqueColumnKeyForRowSelection } from '../components/tables/TableContainer/utils';
import { log } from './logUtils';

interface SelectAllHandlerProps {
  table: Table<any>;
  dispatch: Dispatch<SetStateAction<Actions>>;
}

const selectAllHandler = ({ table, dispatch }: SelectAllHandlerProps) => {
  return () => {
    const isAllSelected = table.getIsAllRowsSelected();
    table.toggleAllRowsSelected(!isAllSelected);
    dispatch({ type: TableActions.TOGGLE_ALL_ROWS_SELECTED, allRowsSelected: !isAllSelected });
  };
};

const CheckboxColumnConfig = (
  rowSelectionConfig: RowSelectionConfig | undefined,
  fieldConfig: { [key: string]: FieldColumnConfig },
): ColumnDef<any>[] => {
  if (!rowSelectionConfig) return [];
  let rowSelectionColumnKey = getUniqueColumnKeyForRowSelection(rowSelectionConfig) ?? '';
  if (!fieldConfig[rowSelectionColumnKey]) {
    // TO DO
    // WE SHOULD LOG SOME ERROR HERE.
    // CURRENTLY WE ARE NOT AS THIS FUNCTION IS TRIGGERED FOR AGGREGATE ALSo
    return [];
  }
  const { showRowSelection, showSelectAll, checkboxClassName } = rowSelectionConfig || {
    showRowSelection: true,
    showSelectAll: true,
    checkboxClassName: '',
  };

  const HeaderCheckbox = ({ table }: { table: Table<any> }) => {
    const { dispatchDataBrowserTableState } = useDataBrowserTableState();
    return (
      <div className={Styles['header-checkbox-cell']}>
        <RowCheckbox
          checked={table.getIsAllRowsSelected()}
          indeterminate={table.getIsSomeRowsSelected()}
          onChange={selectAllHandler({ table, dispatch: dispatchDataBrowserTableState })}
          className={checkboxClassName}
        />
      </div>
    );
  };

  const CellCheckbox = ({ row }: { row: any }) => {
    const {
      tableState: { allRowsSelected },
    } = useDataBrowserTableState();
    return (
      <div className={Styles['checkbox-cell']}>
        <RowCheckbox
          checked={row.getIsSelected()}
          disabled={allRowsSelected}
          indeterminate={row.getIsSomeSelected()}
          onChange={row.getToggleSelectedHandler()}
          className={checkboxClassName}
        />
      </div>
    );
  };
  if (showSelectAll || showRowSelection) {
    return [
      {
        id: 'select',
        header: showSelectAll ? HeaderCheckbox : '',
        cell: showRowSelection ? CellCheckbox : '',
        size: 55,
      },
    ];
  }

  return [];
};

export default CheckboxColumnConfig;
