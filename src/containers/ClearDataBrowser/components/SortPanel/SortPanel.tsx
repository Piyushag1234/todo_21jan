import { Button, DrawerDirections as Directions, Drawer, DrawerStates, Text } from '@cleartax/mint';
import * as Sentry from '@sentry/react';
import { ColumnSchema } from 'components/Filter/types';
import React from 'react';
import { SortOrderRowPanel } from './SortOrderRowPanel';

//styles
import * as Styles from './SortPanelStyles.module.scss';

//context
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { beforeCapture, Fallback } from 'shared/sentry';

export interface ColumnSortConfig {
  desc: boolean;
  id: string;
}

export interface SortPanelProps {
  columnSchema: ColumnSchema;
  sortingState: ColumnSortConfig[];
  onClose: () => void;
  sortBlockedColumns: string[];
}

const SortPanel: React.FC<SortPanelProps> = ({ columnSchema, sortingState, onClose, sortBlockedColumns }) => {
  const { dispatchDataBrowserTableState } = useDataBrowserTableState();
  const [sortPairs, setSortPairs] = React.useState<{ id: string; desc: boolean }[]>(sortingState);

  const handleApplySort = () => {
    const validSortPairs = sortPairs.filter((sortPair) => sortPair.id);
    toggleOnSubmit(validSortPairs);
    onClose();
  };

  const toggleOnSubmit = (sortItems: { id: string; desc: boolean }[]) => {
    dispatchDataBrowserTableState({ type: TableActions.UPDATE_SORT_STATE, tableSort: sortItems });
  };

  return (
    <Drawer direction={Directions.rightToLeft} drawerState={DrawerStates.Open} className={Styles['sort-panel-drawer']}>
      <div>
        <Drawer.Header hideSupport onClose={onClose} className={Styles['sort-panel-drawer-header']}>
          <span className={Styles['drawer-header-text']}>Sort Columns</span>
        </Drawer.Header>
        <div className={Styles['drawer-text-container']}>
          <Text className={Styles['drawer-text']}>
            Prioritise or add multiple sort types across the table. Sorting happens basis column values
          </Text>
        </div>

        <div className={Styles['sort-panel-content']}>
          <SortOrderRowPanel
            schema={columnSchema}
            sortPairs={sortPairs}
            setSortPairs={setSortPairs}
            sortBlockedColumns={sortBlockedColumns}
          />
        </div>
        <div className={Styles['sort-panel-footer']}>
          <Button hierarchy={'filled-primary'} className={Styles['sort-panel-apply-btn']} onClick={handleApplySort}>
            <span className={Styles['sort-panel-apply-btn-text']}>Apply</span>
          </Button>
        </div>
      </div>
    </Drawer>
  );
};

const MemoizedSortPanel = React.memo(SortPanel);

export default Sentry.withErrorBoundary(MemoizedSortPanel, {
  fallback: <Fallback />,
  beforeCapture,
});
