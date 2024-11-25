import { Country } from '@cleartax/ui-repo';
import { getCountry } from './common';
import isNumber from 'lodash/isNumber';
import { moneyInNumber, roundOf } from '@cleartax/mint';

interface Money {
  value?: number;
}

export type I18nMoneyFormatterArgsInterface = {
  value: number;
  locales: string;
  options?: Intl.NumberFormatOptions;
};

export type I18nMoneyFormatterInterface = (params: I18nMoneyFormatterArgsInterface) => string;

export const moneyFormatter = (
  money: Money | undefined = {
    value: 0,
  },
  currencyID?: string,
  locales?: string,
  defaultValue?: string,
): string => {
  if (!money?.value) return defaultValue || '-';

  const country = getCountry();

  let locale = locales || 'en-IN';

  switch (country) {
    case Country.sa:
      locale = 'en-US';
      break;
  }

  const moneyValue = moneyInNumber(roundOf(money.value || 0, 2).toLocaleString(locale)).toFixed(2);

  return currencyID ? moneyValue + ` (${currencyID || ''})` : moneyValue;
};

export const getI18nMoneyFormat: I18nMoneyFormatterInterface = ({ value, locales = 'en-IN', options = {} }) => {
  if (!isNumber(value)) return '-';

  const isNegative = value < 0;

  const formattedAmount = Intl.NumberFormat(locales, options).format(Number(Math.abs(value).toFixed(2)));
  return isNegative ? `-${formattedAmount}` : `${formattedAmount}`;
};
