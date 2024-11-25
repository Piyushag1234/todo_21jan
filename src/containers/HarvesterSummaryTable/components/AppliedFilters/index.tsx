import React, { memo, useCallback, useMemo } from 'react';

import { useFilterSidebarState, SelectedFiltersV2, FILTER_ACTIONS } from '@cleartax/mint';

import { useIngestionTenantContext } from '../../context/IngestionTenantContext';
import { useSummaryContext } from '../../context/SummaryContext';
import * as Styles from './AppliedFiltersStyle.module.scss';
import { AppliedFiltersProps } from './types';
import { useAuthenticationContext } from 'containers/HarvesterSummaryTable/context/AuthenticationContext';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { getAppliedFilters } from 'containers/HarvesterSummaryTable/utils/filterConfig';

const AppliedFilters: React.FC<AppliedFiltersProps> = ({ initialFilterState }) => {
  const { t } = useAuthenticationContext();
  const { tenantConfig } = useIngestionTenantContext();
  const { templateType } = useTabDataContext();
  const { sheetName } = useSummaryContext();
  const {
    state: { appliedFilterState },
    actions: { filterDispatch },
  } = useFilterSidebarState();

  const onClose = useCallback(
    (id: string) => {
      filterDispatch({
        type: FILTER_ACTIONS.REMOVE_FILTER,
        value: {
          identifier: id,
        },
      });
    },
    [filterDispatch],
  );

  const onClearAllClick = useCallback(() => {
    filterDispatch({
      type: FILTER_ACTIONS.INITIALIZE_FILTER,
      initialState: initialFilterState,
    });
  }, [filterDispatch, initialFilterState]);

  /**
   * Dont include smart filters here for Toolbar
   */
  const appliedFiltersForToolbar = useMemo(
    () => getAppliedFilters(appliedFilterState, tenantConfig, templateType, sheetName, t),
    [appliedFilterState, tenantConfig, templateType, sheetName, t],
  );

  return (
    <SelectedFiltersV2
      closable
      filtersApplied={appliedFiltersForToolbar}
      onClose={onClose}
      onClearAllClick={onClearAllClick}
      className={Styles['applied-filter']}
      selectedFilterTextConfig={{
        clearAll: t('Clear All', 'Clear All'),
      }}
    />
  );
};

export default memo(AppliedFilters);

AppliedFilters.displayName = 'AppliedFilters';
