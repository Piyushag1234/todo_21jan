import { getEmptyValueDisplayText, getDisplayValue, isValidDate, getFormattedDate } from './utils';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import moment from 'moment';

describe('Utils its', () => {
  it('getEmptyValueDisplayText should return correct values', () => {
    expect(getEmptyValueDisplayText(FieldConfigDataTypeEnum.Decimal)).toBe(0);
    expect(getEmptyValueDisplayText(FieldConfigDataTypeEnum.String)).toBe('-');
    expect(getEmptyValueDisplayText()).toBe('-');
  });

  it('getDisplayValue should return correct values', () => {
    expect(getDisplayValue(true)).toBe('true');
    expect(getDisplayValue(false)).toBe('false');
    expect(getDisplayValue('')).toBe('-');
    expect(getDisplayValue(123)).toBe(123);
  });

  it('isValidDate should return correct values', () => {
    expect(isValidDate('2023-01-01')).toBe(true);
    expect(isValidDate('invalid-date')).toBe(false);
    expect(isValidDate('12345')).toBe(false);
    expect(isValidDate()).toBe(false);
  });

  it('getFormattedDate should return correct values', () => {
    const epochDate = '1970-01-01';
    expect(getFormattedDate('2023-01-01')).toBe('01-01-2023');
    expect(getFormattedDate('12345')).toBe(moment(epochDate).add(12345, 'days').format('DD-MM-YYYY'));
    expect(getFormattedDate('invalid-date')).toBe('-');
  });
});
