import React from 'react';

// packages
import cx from 'classnames';
import get from 'lodash/get';

// components
import ActionCell from '@/components/ActivityLogs/renderer/ActionCell';
import {
  BatteryWarningIcon,
  CaretCircleDoubleRightDuotoneIcon,
  DownloadFillIcon,
  XCircleDuotoneIcon,
} from '@cleartax/icons';
import { ellipsis, If, moneyConversion, Tag, Text, Unless } from '@cleartax/mint';

// constants
import {
  ActivityLogsBreakdownStatusKeys,
  ActivityLogsStatusKeys,
  ARTEFACT_MAPPER,
  DATA_TYPE_MAPPER,
  DATE_TYPE_MAPPER,
  getBreakdownStatusTagRenderConfig,
  getStatusTagRenderConfig,
  NON_MONEY_NUMERIC_COLS,
  TRIGGER_TYPE_MAPPER,
  ViewOrDownloadDataZipEnabledStatuses,
} from '@/components/ActivityLogs/renderer/constants';
import { ActivityLogsTableActionTypes } from '@/components/ActivityLogs/components/ActivityLogsTable/constants';

// types
import { DataBrowserCustomRenderer } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/renderer/Renderer.module.scss';

export const getCustomRenderer = (
  renderer: (info: any, cb?: (actionType: string, info: any) => void) => React.ReactNode,
  columnList?: string[],
  cb?: (actionType: string, info: any) => void,
): DataBrowserCustomRenderer | undefined => {
  if (!columnList) return undefined;
  const CustomRenderer = (info: any) => renderer(info, cb);
  return (columnList || []).reduce((acc: Record<string, ((info: any) => React.ReactNode) | undefined>, column) => {
    acc[column] = CustomRenderer;
    return acc;
  }, {}) as Record<string, (info: any) => React.ReactNode>;
};

export const activityLogsCustomRenderer: {
  document: (info: any, cb?: (actionType: string, info: any) => void) => React.ReactNode;
} = {
  document(info, cb) {
    const columnId = get(info, 'column.id') as unknown as string;
    const cellValue = get(info, 'getValue', () => '')();
    const hasLongText = cellValue?.length > 20;
    const isValueNumeric = typeof cellValue === 'number';
    const isNonMoneyValue = NON_MONEY_NUMERIC_COLS.includes(columnId);
    const displayValue = isValueNumeric && !isNonMoneyValue ? moneyConversion(cellValue) : cellValue;
    const triggerTypeMappedValue = TRIGGER_TYPE_MAPPER[cellValue as keyof typeof TRIGGER_TYPE_MAPPER];
    const dataTypeMappedValue = DATA_TYPE_MAPPER[cellValue as keyof typeof DATA_TYPE_MAPPER];
    const getArtefactsMappedValues = (artefacts: string[] | null) => {
      return artefacts?.map((artefact) => ARTEFACT_MAPPER[artefact as keyof typeof ARTEFACT_MAPPER]) ?? [];
    };
    const dateTypeMappedValue = DATE_TYPE_MAPPER[cellValue as keyof typeof DATE_TYPE_MAPPER];

    const isViewOrDownloadDataZipDisabled =
      !Boolean(info?.row?.original?.subRows) &&
      !ViewOrDownloadDataZipEnabledStatuses.includes(info?.row?.original?.status || '');

    const isViewErrorLogsDisabled = ![
      ActivityLogsBreakdownStatusKeys.FAILED,
      ActivityLogsBreakdownStatusKeys.COMPLETED,
    ].includes(info?.row?.original?.transformationStatus);

    const actionList = [
      {
        heading: 'Data Actions',
        actions: [
          {
            icon: (
              <DownloadFillIcon
                fill={isViewOrDownloadDataZipDisabled ? 'var(--mint-gray-400)' : 'var(--mint-black-700)'}
              />
            ),
            id: ActivityLogsTableActionTypes.DOWNLOAD_DATA_ZIP,
            label: `Download data.zip`,
            disabled: isViewOrDownloadDataZipDisabled,
            onActionClick: (actionType: string, toggleDropDown?: () => void) => {
              if (!isViewOrDownloadDataZipDisabled) {
                cb?.(actionType, info);
                toggleDropDown?.();
              }
            },
          },
          ...(info?.row?.subRows?.length === 0
            ? [
                {
                  icon: <BatteryWarningIcon />,
                  id: ActivityLogsTableActionTypes.GET_DBT_LOGS_BY_COMMAND,
                  label: 'View Error Logs',
                  disabled: isViewErrorLogsDisabled,
                  onActionClick: (actionType: string, toggleDropDown?: () => void) => {
                    if (!isViewErrorLogsDisabled) {
                      cb?.(actionType, info);
                      toggleDropDown?.();
                    }
                  },
                },
              ]
            : []),
        ],
      },
      {
        heading: 'Activity Actions',
        actions: [
          ...(info?.row?.subRows?.length === 0
            ? [
                // {
                //   icon: <CaretCircleDoubleRightDuotoneIcon fill='var(--mint-black-700)' />,
                //   id: ActivityLogsTableActionTypes.TRIGGER_MANUAL_RUN,
                //   label: `Trigger Now`,
                //   onActionClick: (actionType: string, toggleDropDown?: () => void) => {
                //     cb?.(actionType, info);
                //     toggleDropDown?.();
                //   },
                // },
              ]
            : [
                {
                  icon: <XCircleDuotoneIcon fill='var(--mint-red-700)' />,
                  id: ActivityLogsTableActionTypes.ABORT_TRIGGER,
                  label: `Abort Request`,
                  disabled: info?.row?.original?.status === ActivityLogsStatusKeys.COMPLETED,
                  onActionClick: (actionType: string, toggleDropDown?: () => void) => {
                    cb?.(actionType, info);
                    toggleDropDown?.();
                  },
                },
              ]),
        ],
      },
    ];

    const CELL_CLASSES = cx({
      [Styles?.['document-cell']]: true,
      [Styles?.['numeric']]: isValueNumeric && !isNonMoneyValue,
    });

    if (columnId === 'type') {
      return (
        <Text size='xsmall' className={`${CELL_CLASSES}`} colorClass='text-gray-800'>
          {dataTypeMappedValue?.value || displayValue}
        </Text>
      );
    }

    if (columnId === 'triggerType') {
      return (
        <Text size='xsmall' className={`${CELL_CLASSES}`} colorClass='text-gray-800'>
          {triggerTypeMappedValue?.value || displayValue}
        </Text>
      );
    }

    if (columnId === 'artefacts') {
      return (
        <div className={`${CELL_CLASSES}`}>
          <If condition={Array.isArray(cellValue)}>
            {getArtefactsMappedValues(cellValue as unknown as string[]).map((artefact, index) => (
              <Tag size='sm' variant={artefact?.tagVariant as any} key={index}>
                {artefact?.value}
              </Tag>
            ))}
          </If>
          <Unless condition={Array.isArray(cellValue)}>
            <Text size='xsmall' className={`${CELL_CLASSES}`}>
              {cellValue || '-'}
            </Text>
          </Unless>
        </div>
      );
    }

    if (columnId === 'dateType') {
      return (
        <Text size='xsmall' className={`${CELL_CLASSES}`} colorClass='text-gray-800'>
          {dateTypeMappedValue?.value || displayValue}
        </Text>
      );
    }

    if (columnId === 'action') {
      return <ActionCell actionList={actionList} />;
    }

    return hasLongText ? (
      <div title={cellValue} className={CELL_CLASSES}>
        {ellipsis(displayValue, 20)}
      </div>
    ) : (
      <div className={CELL_CLASSES}>{displayValue || '-'}</div>
    );
  },
};

export const columnStyleConfig = {
  status: {
    rendererType: 'tag',
    rendererProperties: getStatusTagRenderConfig(),
  },
  extractionStatus: {
    rendererType: 'tag',
    rendererProperties: getBreakdownStatusTagRenderConfig(),
  },
  transformationStatus: {
    rendererType: 'tag',
    rendererProperties: getBreakdownStatusTagRenderConfig(),
  },
  ingestionStatus: {
    rendererType: 'tag',
    rendererProperties: getBreakdownStatusTagRenderConfig(),
  },
};
