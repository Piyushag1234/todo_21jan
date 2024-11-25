import React from 'react';
import { createDownloadAction, getTableActionsConfig } from './config';
import { ActionOptions } from './types';
import { DownloadIcon, SortIcon, TableIcon } from '@cleartax/icons';
import { AggregateTableDownloadConfig } from '../tables/TableContainer/types';

describe('createDownloadAction', () => {
  it('should create download actions with default labels', () => {
    const actions = createDownloadAction();

    expect(actions).toEqual({
      heading: '',
      separator: true,
      actions: [
        {
          icon: expect.any(Object),
          label: 'Download',
          id: ActionOptions.DOWNLOAD,
        },
      ],
    });
  });

  it('should create download actions with default labels and summary action if config is provided', () => {
    const aggregateTableDownloadConfig: AggregateTableDownloadConfig = {
      actionBtnText: 'Download Summary',
      exportName: 'G1_REPORT',
    };

    const actions = createDownloadAction(undefined, aggregateTableDownloadConfig);

    expect(actions).toEqual({
      heading: '',
      separator: true,
      actions: [
        {
          icon: expect.any(Object),
          label: 'Download',
          id: ActionOptions.DOWNLOAD,
        },
        {
          icon: expect.any(Object),
          label: 'Download Summary',
          id: ActionOptions.DOWNLOAD_SUMMARY,
        },
      ],
    });
  });

  it('should create download actions with custom labels', () => {
    const customLabel = 'Custom Download';
    const customSummaryLabel = 'Custom Summary Download';
    const aggregateTableDownloadConfig: AggregateTableDownloadConfig = {
      actionBtnText: customSummaryLabel,
      exportName: 'customExportName',
    };

    const actions = createDownloadAction(customLabel, aggregateTableDownloadConfig);

    expect(actions).toEqual({
      heading: '',
      separator: true,
      actions: [
        {
          icon: expect.any(Object),
          label: customLabel,
          id: ActionOptions.DOWNLOAD,
        },
        {
          icon: expect.any(Object),
          label: customSummaryLabel,
          id: ActionOptions.DOWNLOAD_SUMMARY,
        },
      ],
    });
  });
});

// Test for getTableActionsConfig Component

describe('getTableActionsConfig', () => {
  it('should return default actions when no config is provided', () => {
    const result = getTableActionsConfig();
    expect(result).toEqual({
      heading: '',
      separator: true,
      actions: [
        {
          icon: <TableIcon />,
          label: 'Show/Hide Reorder Column',
          id: ActionOptions.REORDER_COLUMN,
        },
        {
          icon: <SortIcon />,
          label: 'Sort',
          id: ActionOptions.SORT,
        },
        {
          icon: <TableIcon />,
          label: 'Pivot (Coming Soon)',
          disabled: true,
          id: ActionOptions.PIVOT,
        },
        {
          icon: <TableIcon />,
          label: 'Aggregate (Coming Soon)',
          disabled: true,
          id: ActionOptions.AGGREGATE,
        },
      ],
    });
  });

  it('should return actions without reorder column when showReorderColumnAction is false', () => {
    const result = getTableActionsConfig({ showReorderColumnAction: false });
    expect(result.actions).not.toContainEqual({
      icon: <TableIcon />,
      label: 'Show/Hide Reorder Column',
      id: ActionOptions.REORDER_COLUMN,
    });
  });

  it('should return actions without sort action when showSortAction is false', () => {
    const result = getTableActionsConfig({ showSortAction: false });
    expect(result.actions).not.toContainEqual({
      icon: <SortIcon />,
      label: 'Sort',
      id: ActionOptions.SORT,
    });
  });

  it('should return actions without pivot action when showPivotAction is false', () => {
    const result = getTableActionsConfig({ showPivotAction: false });
    expect(result.actions).not.toContainEqual({
      icon: <TableIcon />,
      label: 'Pivot (Coming Soon)',
      disabled: true,
      id: ActionOptions.PIVOT,
    });
  });

  it('should return actions without aggregate action when showAggregateAction is false', () => {
    const result = getTableActionsConfig({ showAggregateAction: false });
    expect(result.actions).not.toContainEqual({
      icon: <TableIcon />,
      label: 'Aggregate (Coming Soon)',
      disabled: true,
      id: ActionOptions.AGGREGATE,
    });
  });

  it('should return actions with only sort action when other actions are false', () => {
    const result = getTableActionsConfig({
      showReorderColumnAction: false,
      showSortAction: true,
      showPivotAction: false,
      showAggregateAction: false,
    });
    expect(result.actions).toEqual([
      {
        icon: <SortIcon />,
        label: 'Sort',
        id: ActionOptions.SORT,
      },
    ]);
  });
});
