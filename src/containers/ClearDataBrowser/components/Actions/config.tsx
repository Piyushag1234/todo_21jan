import React from 'react';
import { Action, ActionOptions, TableActionConfig } from './types';
import { DownloadIcon, SortIcon, TableIcon } from '@cleartax/icons';
import { AggregateTableDownloadConfig } from '../tables/TableContainer/types';

export const createDownloadAction = (
  label?: string,
  aggregateTableDownloadConfig?: AggregateTableDownloadConfig,
  actionHeading?: React.ReactNode,
): Action => {
  const actions = [
    {
      icon: <DownloadIcon />,
      label: label || 'Download',
      id: ActionOptions.DOWNLOAD,
    },
  ];

  if (aggregateTableDownloadConfig) {
    actions.push({
      icon: <DownloadIcon />,
      label: aggregateTableDownloadConfig.actionBtnText || 'Download Summary',
      id: ActionOptions.DOWNLOAD_SUMMARY,
    });
  }

  const headingText = actionHeading || '';

  return {
    heading: headingText as any,
    separator: false,
    actions,
  };
};
export const getTableActionsConfig = (config: TableActionConfig = {}): Action => {
  const {
    showReorderColumnAction = true,
    showSortAction = true,
    showPivotAction = true,
    showAggregateAction = true,
  } = config;

  const actions = [];

  if (showReorderColumnAction) {
    actions.push({
      icon: <TableIcon />,
      label: 'Show/Hide Reorder Column',
      id: ActionOptions.REORDER_COLUMN,
    });
  }

  if (showSortAction) {
    actions.push({
      icon: <SortIcon />,
      label: 'Sort',
      id: ActionOptions.SORT,
    });
  }

  if (showPivotAction) {
    actions.push({
      icon: <TableIcon />,
      label: 'Pivot (Coming Soon)',
      disabled: true,
      id: ActionOptions.PIVOT,
    });
  }

  if (showAggregateAction) {
    actions.push({
      icon: <TableIcon />,
      label: 'Aggregate (Coming Soon)',
      disabled: true,
      id: ActionOptions.AGGREGATE,
    });
  }

  return {
    heading: '',
    separator: true,
    actions,
  };
};
