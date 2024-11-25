import React, { memo, useMemo, useEffect } from 'react';

import { TableSLabelIcon } from '@cleartax/ct-icons';
import {
  Body,
  Button,
  DropDownMenu,
  DropDownPosition,
  If,
  Stack,
  UAMWrapper,
  UIState,
  useFilterSidebarState,
} from '@cleartax/mint';

import get from 'lodash/get';

import { useAuthenticationContext } from 'containers/HarvesterSummaryTable/context/AuthenticationContext';
import { useIngestionTenantContext } from 'containers/HarvesterSummaryTable/context/IngestionTenantContext';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { getActionDropdownConfig } from 'containers/HarvesterSummaryTable/utils/actionConfig';
import { getFilterPayload } from 'containers/HarvesterSummaryTable/utils/filterConfig';

import { useReportDataContext } from '../../context/ReportDataContext';
import { useSummaryContext } from '../../context/SummaryContext';
import FilterButton from './FilterButton';
import * as Styles from './Toolbar.module.scss';
import { ToolbarProps } from './types';
import HarvesterReportDownloadButton from './HarvesterReportDownloadButton';
import { useSmartFilterState } from 'containers/HarvesterSummaryTable/context/SmartFilterContext';
import { useHeaderTimeFilterState } from 'containers/HarvesterSummaryTable/context/HeaderTimeFIlterContext';
import { getSheetLevelConfigs } from 'containers/HarvesterSummaryTable/utils/tenantUtils';

const Toolbar: React.FC<ToolbarProps> = ({ showSelection = false, interactionCallbacks, actions = {} }) => {
  const { t, mode } = useAuthenticationContext();
  const { tenantConfig } = useIngestionTenantContext();
  const { templateType } = useTabDataContext();
  const { totalDocCount = 0, documentCountSummary, sheetName, refetchData } = useSummaryContext();
  const { selectedRecords, areAllRecordsSelected, clearRowSelection } = useReportDataContext();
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

  /**
   * Added the dependencies of all the three filters to clear the checkboxes and reset row selection on change of any filter.
   * Not to be removed.
   */

  useEffect(() => {
    clearRowSelection();
  }, [appliedFilterState, smartFilterState, headerTimeFilter, clearRowSelection]);

  const viewSummaryOptions = useMemo(
    () => getSheetLevelConfigs(tenantConfig, templateType, sheetName)?.viewSummaryOptions || [],
    [sheetName, templateType, tenantConfig],
  );

  const totalRecordsFromSmartFilter = useMemo(() => {
    const smartFilterValue = Object.values(smartFilterState || {})?.[0]?.values?.[0] || '';

    if (!smartFilterValue) return totalDocCount;
    if (!viewSummaryOptions?.length) return totalDocCount;

    /**
     * smart filter value eg. `WARNING_STATE` will have to be searched from viewSummaryOptions.
     * viewSummaryOptions ctFields will be like `summary.tan.WARNING_STATE.count`
     * viewSummaryItem will be of type `ViewColumnOptions`
     * documentCountSummary will be of type `DocumentCountSummaryResponse`
     */
    const viewSummaryItem = viewSummaryOptions?.find((item) => item?.ctField?.includes(smartFilterValue)) || {};
    return get(documentCountSummary, viewSummaryItem?.ctField || '', totalDocCount) || totalDocCount;
  }, [documentCountSummary, smartFilterState, totalDocCount, viewSummaryOptions]);

  const { actionDropdownConfig, buttons } = actions;

  /**
   * Custom Actions sent in prop as part of config
   * Harvester Report Download Action is concatenated here in this buttons.map
   */
  const actionButtonEleList = useMemo(() => {
    return buttons
      ?.map((button) => {
        /**
         * Maps into Custom Actions (like Import file)
         */
        const buttonDisabled =
          button?.disabled ||
          (button?.disabledWhenNoSelection &&
            (!selectedRecords || selectedRecords.size === 0) &&
            !areAllRecordsSelected);
        const buttonOnClick = () => {
          if (button?.onClickCallbackKey) {
            const callback = interactionCallbacks?.[button?.onClickCallbackKey];
            callback &&
              callback({
                selectedRecords,
                filterState: getFilterPayload(totalFilters, tenantConfig, templateType, sheetName),
                clearRowSelection,
                refetchData,
                templateType,
                sheetName,
              });
          }
        };
        return (
          <UAMWrapper
            key={button.key}
            lockPosition={{ top: -12, right: -12 }}
            tooltipPosition='top'
            variant={button.isAccessible ? UIState.DISABLED : UIState.LOCKED}
            isAccessible={button.isAccessible && !button.disabled}
            tooltipChildren={button.disabled ? button.disabledTooltip : ''}
          >
            <Button
              onClick={buttonOnClick}
              hierarchy={button.hierarchy || 'filled-primary'}
              size='sm'
              text={button.text}
              iconLeft={button?.iconLeft}
              iconRight={button?.iconRight}
              className={Styles['primary-action-button']}
              disabled={buttonDisabled}
            />
          </UAMWrapper>
        );
      })
      .concat(
        /**
         * Concat Download Report Default Action into mapped custom actions
         */
        <HarvesterReportDownloadButton key={actions.harvesterReport?.button?.key} {...actions.harvesterReport} />,
      );
  }, [
    actions.harvesterReport,
    totalFilters,
    areAllRecordsSelected,
    buttons,
    clearRowSelection,
    interactionCallbacks,
    refetchData,
    selectedRecords,
    sheetName,
    templateType,
    tenantConfig,
  ]);

  const actionsConfig = useMemo(
    () =>
      getActionDropdownConfig(
        selectedRecords,
        areAllRecordsSelected,
        tenantConfig,
        templateType,
        sheetName,
        totalFilters,
        clearRowSelection,
        refetchData,
        mode,
        actionDropdownConfig,
        interactionCallbacks,
        documentCountSummary,
      ),
    [
      actionDropdownConfig,
      totalFilters,
      areAllRecordsSelected,
      clearRowSelection,
      documentCountSummary,
      interactionCallbacks,
      mode,
      refetchData,
      selectedRecords,
      sheetName,
      templateType,
      tenantConfig,
    ],
  );

  return (
    <Stack className='p-3'>
      <FilterButton />
      <Stack className='ml-auto'>
        <If condition={showSelection}>
          <Body
            size='md'
            text={`${t('Selected rows', 'Selected rows')}: ${
              areAllRecordsSelected ? totalRecordsFromSmartFilter : selectedRecords?.size || 0
            }`}
            className={Styles['selected-rows-text']}
          />
          {actionDropdownConfig && (
            <Stack className={Styles['action-dropdown']}>
              <DropDownMenu
                buttonText={t('Actions', 'Actions')}
                position={DropDownPosition.Bottom}
                actionList={actionsConfig}
                Icon={TableSLabelIcon}
              />
            </Stack>
          )}
          {actionButtonEleList}
        </If>
      </Stack>
    </Stack>
  );
};

export default memo(Toolbar);

Toolbar.displayName = 'Toolbar';
