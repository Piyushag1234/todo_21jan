import React, { memo } from 'react';

import { Button, If, MetricCardsV2, Stack, StackDirection, Unless, useFilterSidebarState } from '@cleartax/mint';

import { useAuthenticationContext } from 'containers/HarvesterSummaryTable/context/AuthenticationContext';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { HarvesterSummaryTableProps } from 'containers/HarvesterSummaryTable/types';

import { useIngestionTenantContext } from '../../context/IngestionTenantContext';
import { useSummaryContext } from '../../context/SummaryContext';
import { useGetMetrcisCard } from '../../utils/useMetricsCard';
import AppliedFilters from '../AppliedFilters';
import Loader from '../Loader';
import NoData from '../NoData';
import SummaryTable from '../SummaryTable';
import * as Styles from '../SummaryTable/SummaryTable.module.scss';
import Toolbar from '../Toolbar';
import BannerComponent from '../BannerInformation/Banner';
import { useSmartFilterState } from 'containers/HarvesterSummaryTable/context/SmartFilterContext';
import { GetDocCountValue } from './util';
import { FIRST_METRIC_CARD_ENUM } from './constant';
import isEmpty from 'lodash/isEmpty';
import { useReportDataContext } from 'containers/HarvesterSummaryTable/context/ReportDataContext';

const TabContent: React.FC<HarvesterSummaryTableProps> = ({ interactionCallbacks, metricCardsConfig }) => {
  const { t } = useAuthenticationContext();
  const { tenantConfig = {} } = useIngestionTenantContext();
  const { templateType, templateConfig } = useTabDataContext();
  const { documentCountSummary = {}, totalDocCount, loading, sheetName } = useSummaryContext();
  const { selectedRecords, areAllRecordsSelected } = useReportDataContext();
  const {
    state: { appliedFilterState },
  } = useFilterSidebarState();

  const { metricsCardsData, onClick } = useGetMetrcisCard({
    tenantConfig,
    templateType,
    documentCountSummary,
    sheetName,
    t,
    metricCardsConfig,
  });

  const { initialFilterState, showSelection, noDataPresent, actions = {} } = templateConfig;
  const { isDataPresent } = documentCountSummary || {};

  const { smartFilterState } = useSmartFilterState();
  const filterType = smartFilterState?.recordStatus?.values?.[0];
  const smartFilter = filterType !== undefined ? (filterType as string) : FIRST_METRIC_CARD_ENUM;

  return (
    <Stack direction={StackDirection.TopDown} className='h-full'>
      <If condition={Boolean(documentCountSummary)}>
        <MetricCardsV2 cards={metricsCardsData} isCardClickable={true} onClick={onClick} defaultActiveCardIndex={0} />
        <Stack direction={StackDirection.LeftToRight}>
          <div className={Styles['banner']}>
            <BannerComponent />
          </div>
          <If condition={!isEmpty(metricCardsConfig?.buttonMap?.[smartFilter])}>
            <div className={Styles['button']}>
              <Button
                onClick={() =>
                  metricCardsConfig?.buttonMap?.[smartFilter]?.handler?.({
                    selectedRecords,
                    areAllRecordsSelected,
                    filters: { appliedFilterState, smartFilterState },
                  })
                }
                disabled={
                  Boolean(metricCardsConfig?.buttonMap?.[smartFilter]?.disabled) ||
                  GetDocCountValue(smartFilter, metricsCardsData) === '0'
                }
              >
                {metricCardsConfig?.buttonMap?.[smartFilter]?.label}
              </Button>
            </div>
          </If>
        </Stack>
        <Toolbar showSelection={showSelection} interactionCallbacks={interactionCallbacks} actions={actions} />
        <AppliedFilters initialFilterState={initialFilterState} />
        <If condition={loading}>
          <Loader />
        </If>
        <Unless condition={loading}>
          <If condition={totalDocCount === 0 && !isDataPresent}>
            <NoData
              {...noDataPresent}
              interactionCallbacks={interactionCallbacks}
              classNames={Styles['no-data-container']}
            />
          </If>
          <Unless condition={totalDocCount === 0 && !isDataPresent}>
            <SummaryTable
              showSelection={showSelection}
              interactionCallbacks={interactionCallbacks}
              initialFilterState={initialFilterState}
            />
          </Unless>
        </Unless>
      </If>
      <Unless condition={Boolean(documentCountSummary)}>
        <Loader />
      </Unless>
    </Stack>
  );
};

export default memo(TabContent);

TabContent.displayName = 'TabContent';
