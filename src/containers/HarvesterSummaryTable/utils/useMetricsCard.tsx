import { useMemo, useCallback } from 'react';

import { MetricCardType } from '@cleartax/mint/lib/types/MetricCardsV2/types';
import { MetricsCardProps } from '@cleartax/mint/lib/types/PageLayout/types';
import get from 'lodash/get';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';

import { MetricCardsConfig, TranslateFunc } from '../types';
import { getSheetLevelConfigs } from './tenantUtils';
import { ViewColumnOptions } from 'clients/ingestion-config-service/models/view-column-options';
import { useSmartFilterState } from '../context/SmartFilterContext';
import { FilterTypes } from '@cleartax/mint';
import { getI18nMoneyFormat } from '../../../utils/money';

export interface GetMetricsCardHookParamType {
  tenantConfig: ResponseTenantProductResponse;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  documentCountSummary: DocumentCountSummaryResponse;
  sheetName: string;
  t: TranslateFunc;
  metricCardsConfig?: MetricCardsConfig;
}

export const useGetMetrcisCard = (params: GetMetricsCardHookParamType): MetricsCardProps => {
  const { tenantConfig, templateType, documentCountSummary, sheetName, t, metricCardsConfig } = params;

  const { setSmartFilter } = useSmartFilterState();

  const handleOnCardClick = useCallback(
    (cardDetail: MetricCardType) => {
      const { rendererProps = {} } = cardDetail;
      const { filterKey = '', filterType, filterValues } = rendererProps;

      if (filterKey) {
        setSmartFilter({
          [`${filterKey}`]: {
            filterType: filterType === 'EXACT_MATCH' ? FilterTypes.CHECKBOX : FilterTypes.SEARCH,
            values: filterValues as string[],
            source: '',
          },
        });
      } else {
        setSmartFilter({});
      }
    },
    [setSmartFilter],
  );

  const ingestionSheetConfigs = useMemo(
    () => getSheetLevelConfigs(tenantConfig, templateType, sheetName),
    [sheetName, templateType, tenantConfig],
  );
  const tenantSummaryConfig = useMemo(
    () => ingestionSheetConfigs?.viewSummaryOptions,
    [ingestionSheetConfigs?.viewSummaryOptions],
  );

  const totalCountObj = useMemo(
    () => tenantSummaryConfig?.find((config) => config.ctField === metricCardsConfig?.totalCountKey),
    [metricCardsConfig?.totalCountKey, tenantSummaryConfig],
  );

  const metricCards: MetricCardType[] = useMemo(() => {
    const tempMetricCards: MetricCardType[] = [];
    let summaryConfig = tenantSummaryConfig;

    if (totalCountObj) {
      const ctFieldSecondary = get(totalCountObj, 'rendererProps.ctFieldSecondary', '') as string;
      const rendererProps = get(totalCountObj, 'rendererProps', '') as {
        [key: string]: unknown;
      };

      tempMetricCards.push({
        firstRowText: t(totalCountObj?.userField || '', totalCountObj?.userField || ''),
        secondRowText: '',
        thirdRowText: get(documentCountSummary, totalCountObj?.ctField || '', 0).toString(),
        fourthRowText:
          getI18nMoneyFormat({
            value: get(documentCountSummary, ctFieldSecondary, 0) || 0,
            locales: 'en-IN',
            options: { style: 'currency', currency: 'INR' },
          }) || '-',
        rendererProps,
        type: 'count',
        isSeperator: true,
      });
      summaryConfig = tenantSummaryConfig?.filter((config) => config.ctField !== metricCardsConfig?.totalCountKey);
    }
    let ind = 0;
    summaryConfig?.forEach((config: ViewColumnOptions) => {
      const ctFieldSecondary = get(config, 'rendererProps.ctFieldSecondary', '') as string;
      const rendererProps = (get(config, 'rendererProps', {}) || {}) as {
        [key: string]: unknown;
      };

      tempMetricCards.push({
        firstRowText: `Step ${ind + 1}`,
        secondRowText: t(config?.userField || '', config?.userField || ''),
        thirdRowText: get(documentCountSummary, config?.ctField || '', 0).toString(),
        fourthRowText:
          getI18nMoneyFormat({
            value: get(documentCountSummary, ctFieldSecondary, 0) || 0,
            locales: 'en-IN',
            options: { style: 'currency', currency: 'INR' },
          }) || '-',
        rendererProps,
        type: 'count',
      });
      ind = ind + 1;
    });
    return tempMetricCards;
  }, [documentCountSummary, metricCardsConfig?.totalCountKey, t, tenantSummaryConfig, totalCountObj]);

  return useMemo(
    () => ({
      metricsCardsData: metricCards,
      onClick: handleOnCardClick,
    }),
    [metricCards, handleOnCardClick],
  );
};
