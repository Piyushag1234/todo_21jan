import classNames from 'classnames';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import moment from 'moment';
import React from 'react';
import * as Styles from './CustomRendererStyles.module.scss';
import { timestampFormat } from './types';
import {
  EMPTY_CELL_TEXT,
  getDisplayValue,
  getFormattedDate,
  getEmptyValueDisplayText,
  isCellEmpty,
  moneyRoundOff,
} from './utils';

interface DefaultRendererProps {
  info: any;
  maxCharLength: number;
  type?: FieldConfigDataTypeEnum;
  wrapText?: boolean;
}

export const defaultRenderer = ({ info, maxCharLength, type, wrapText }: DefaultRendererProps): JSX.Element => {
  const cellValue = info?.getValue();
  const rendererText = isCellEmpty(cellValue) ? getEmptyValueDisplayText(type) : getDisplayValue(cellValue);
  return <CustomCellRenderer displayText={rendererText} wrapText={wrapText} />;
};

export const currencyRenderer = (info: any, wrapText?: boolean): JSX.Element => {
  const renderedValue = moneyRoundOff(info?.getValue() || 0);
  return <CustomCellRenderer displayText={renderedValue} wrapText={wrapText} cellClass={Styles['full-width']} />;
};

export const dateRenderer = (info: any, wrapText?: boolean): JSX.Element => {
  const dateValue = info?.getValue();

  const rendererText = getFormattedDate(dateValue);

  return <CustomCellRenderer displayText={rendererText} wrapText={wrapText} />;
};

export const timestampRenderer = (info: any, wrapText?: boolean): JSX.Element => {
  const formattedTimestamp = info?.getValue() ? moment(info?.getValue()).format(timestampFormat) : EMPTY_CELL_TEXT;
  return <CustomCellRenderer displayText={formattedTimestamp} wrapText={wrapText} />;
};

const CustomCellRenderer: React.FC<{
  displayText: string | number;
  wrapText?: boolean;
  cellClass?: string;
}> = ({ displayText, wrapText, cellClass = '' }) => {
  const cellClassName = classNames({
    [Styles['table-cell']]: wrapText,
    [Styles['table-cell-ellipse']]: !wrapText,
    [cellClass]: Boolean(cellClass),
  });

  const innerClassName = classNames({
    [Styles['table-cell-ellipse-content']]: !wrapText,
  });
  return (
    <div className={cellClassName} title={`${displayText}`}>
      <div className={innerClassName}>{displayText}</div>
    </div>
  );
};
