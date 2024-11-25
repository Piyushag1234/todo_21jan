import React from 'react';
import { CustomiseColumn, CustomColumn } from '@cleartax/mtsg-ui';
import * as Sentry from '@sentry/react';
import {
  convertToCustomColumns,
  convertToOrderedColumnConfig,
  FieldColumnConfig,
} from 'containers/ClearDataBrowser/utils/tableConfigUtils';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';
import { beforeCapture, Fallback } from 'shared/sentry';
import { GroupConfig } from './tables/TableContainer/types';

export interface ColumnReorderProps {
  onClose: () => void;
  columnConfig: { [key: string]: FieldColumnConfig };
  setConfig: (config: CustomColumn[]) => void;
  config: CustomColumn[];
  groupConfigs?: GroupConfig[];
}

const CustomColumnDrawer: React.FC<ColumnReorderProps> = (props) => {
  const { onClose, config, setConfig, columnConfig, groupConfigs } = props;
  const { dispatchDataBrowserTableState } = useDataBrowserTableState();
  const customColumnConfig = config.length > 0 ? config : convertToCustomColumns(columnConfig, groupConfigs);

  const onClickSaveConfig = (updatedConfig: CustomColumn[]) => {
    const orderedColumnConfig = convertToOrderedColumnConfig(updatedConfig, columnConfig);
    dispatchDataBrowserTableState({ type: TableActions.UPDATE_COLUMN_CONFIG, columnConfig: orderedColumnConfig });
    setConfig(updatedConfig);
    onClose();
  };

  return (
    <div className='re-order-columns'>
      <CustomiseColumn
        customiseColLabel={'Re-order or pin columns'}
        open={true}
        onClose={onClose}
        configDetails={customColumnConfig}
        onConfigSave={onClickSaveConfig}
      />
    </div>
  );
};

const MemoizedCustomColumnDrawer = React.memo(CustomColumnDrawer);

export default Sentry.withErrorBoundary(MemoizedCustomColumnDrawer, {
  fallback: <Fallback />,
  beforeCapture,
});
