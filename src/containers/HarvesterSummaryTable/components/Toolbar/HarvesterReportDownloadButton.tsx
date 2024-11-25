import React, { useCallback, useMemo } from 'react';
import { UAMWrapper, Button, UIState, useFilterSidebarState } from '@cleartax/mint';
import { TemplateActions } from 'containers/HarvesterSummaryTable/types';
import * as Styles from './Toolbar.module.scss';
import { useDownloadHarvesterReport } from 'containers/HarvesterSummaryTable/hooks/useDownloadHarvesterReport';
import { getFilterPayload } from 'containers/HarvesterSummaryTable/utils/filterConfig';
import { useReportDataContext } from 'containers/HarvesterSummaryTable/context/ReportDataContext';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { useIngestionTenantContext } from 'containers/HarvesterSummaryTable/context/IngestionTenantContext';
import { useSummaryContext } from 'containers/HarvesterSummaryTable/context/SummaryContext';
import { useSmartFilterState } from 'containers/HarvesterSummaryTable/context/SmartFilterContext';
import { useHeaderTimeFilterState } from 'containers/HarvesterSummaryTable/context/HeaderTimeFIlterContext';

const HarvesterReportDownloadButton: React.FC<TemplateActions['harvesterReport']> = ({
  button,
  onFailure,
  onSuccess,
}) => {
  const { downloadHarvesterReport, loading = false } = useDownloadHarvesterReport({
    onFailure,
    onSuccess,
  });
  const { tenantConfig } = useIngestionTenantContext();
  const { templateType } = useTabDataContext();
  const { sheetName, refetchData, totalDocCount = 0 } = useSummaryContext();
  const { selectedRecords, areAllRecordsSelected, clearRowSelection, summaryReportData } = useReportDataContext();
  /**
   * Filters -
   * There are 3 types of filters
   * 1. Sidebar Filters
   * 2. Header Filters (biz, fy, quarter)
   * 3. Smart Filters
   *
   */
  const {
    state: { appliedFilterState },
  } = useFilterSidebarState();
  const { smartFilterState } = useSmartFilterState();
  const { headerTimeFilter = {} } = useHeaderTimeFilterState();

  const totalFilters = useMemo(
    () => ({
      ...appliedFilterState,
      ...smartFilterState,
      ...headerTimeFilter,
    }),
    [appliedFilterState, smartFilterState, headerTimeFilter],
  );

  const harvesterReportDisabled = useMemo(() => {
    return (
      button?.disabled ||
      (button?.disabledWhenNoSelection && (!selectedRecords || selectedRecords.size === 0) && !areAllRecordsSelected) ||
      totalDocCount === 0 ||
      summaryReportData.length === 0
    );
  }, [
    areAllRecordsSelected,
    button?.disabled,
    button?.disabledWhenNoSelection,
    selectedRecords,
    summaryReportData.length,
    totalDocCount,
  ]);

  const handleDownloadReportClick = useCallback(() => {
    downloadHarvesterReport({
      selectedRecords,
      areAllRecordsSelected,
      filterState: getFilterPayload(totalFilters, tenantConfig, templateType, sheetName),
      clearRowSelection,
      refetchData,
      templateType,
      sheetName,
      mode: 'tds',
    });
  }, [
    totalFilters,
    clearRowSelection,
    downloadHarvesterReport,
    areAllRecordsSelected,
    refetchData,
    selectedRecords,
    sheetName,
    templateType,
    tenantConfig,
  ]);

  return (
    <UAMWrapper
      key={button?.text}
      lockPosition={{ top: -12, right: -12 }}
      tooltipPosition='top'
      variant={button?.isAccessible ? UIState.DISABLED : UIState.LOCKED}
      isAccessible={button?.isAccessible && !button?.disabled}
      tooltipChildren={button?.disabled ? button?.disabledTooltip : ''}
    >
      <Button
        onClick={handleDownloadReportClick}
        hierarchy={button?.hierarchy || 'filled-primary'}
        size='sm'
        text={button?.text}
        iconLeft={button?.iconLeft}
        iconRight={button?.iconRight}
        className={Styles['primary-action-button']}
        disabled={harvesterReportDisabled}
        loading={loading}
      />
    </UAMWrapper>
  );
};

export default React.memo(HarvesterReportDownloadButton);
