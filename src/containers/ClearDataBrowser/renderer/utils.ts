import { moneyConversion, roundOf } from '@cleartax/mint';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import moment from 'moment';
import { dateFormat, epochDate, formattedEpochDate, validDate } from './types';
export const EMPTY_CELL_TEXT = '-';
export const moneyRoundOff = (value: number, precision = 2, roundOffPlace = 5): string => {
  return moneyConversion(roundOf(value, roundOffPlace).toFixed(precision));
};
export const isCellEmpty = (cellValue: string | number) => {
  return cellValue == null || cellValue === '' || cellValue === 0;
};

export const getEmptyValueDisplayText = (type?: FieldConfigDataTypeEnum): number | string => {
  switch (type) {
    case FieldConfigDataTypeEnum.Decimal:
    case FieldConfigDataTypeEnum.BigDecimal:
    case FieldConfigDataTypeEnum.Integer:
      return 0;
    case FieldConfigDataTypeEnum.String:
    default:
      return '-';
  }
};

export const getDisplayValue = (value: number | string | boolean): string | number => {
  if (typeof value == 'boolean') {
    return `${value}`;
  }
  if (!value) return EMPTY_CELL_TEXT;
  return value;
};

export const isValidDate = (date?: string): boolean => {
  if (!date || !isNaN(Number(date))) {
    return false;
  }
  return moment(date).isValid();
};

export const formatDate = (date?: string): string => {
  return moment(date).format(dateFormat);
};

export const formatDaysFromEpoch = (days: number): string => {
  const newDate = moment(epochDate).add(days, 'days');
  return newDate.format(dateFormat);
};

export const getFormattedDate = (dateValue: any) => {
  let rendererText = '';
  if (isValidDate(dateValue)) {
    rendererText = formatDate(dateValue);
  } else {
    const daysFromEpoch = parseInt(dateValue, 10);
    if (!isNaN(daysFromEpoch)) {
      rendererText = formatDaysFromEpoch(daysFromEpoch);
    } else {
      rendererText = EMPTY_CELL_TEXT;
    }
  }

  if (rendererText === formattedEpochDate) {
    rendererText = EMPTY_CELL_TEXT;
  }
  return rendererText;
};
