import { TFunction, useTranslation as useTranslationHook } from '@cleartax/mint';
import { I18nCreation } from '@cleartax/mint';
import { Country } from '@cleartax/ui-repo';

export const i18nInstances = new I18nCreation(
  ['patterns'],
  '/i18n/locales/ui-repo',
  (window.sessionStorage.getItem('country') as Country) || Country.in,
).createI18nInstance();

const useTranslation = (
  keyPrefix: string,
): {
  t: TFunction<'patterns'>;
} => {
  const { t } = useTranslationHook('patterns', {
    i18n: i18nInstances,
    keyPrefix,
  });
  return {
    t,
  };
};

export default useTranslation;
