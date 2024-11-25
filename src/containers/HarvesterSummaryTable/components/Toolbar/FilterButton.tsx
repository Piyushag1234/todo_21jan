import React, { memo, useCallback, useMemo } from 'react';

import { FunnelIcon } from '@cleartax/icons';
import { Button, Tag, useFilterSidebarState } from '@cleartax/mint';

import { useAuthenticationContext } from 'containers/HarvesterSummaryTable/context/AuthenticationContext';
import { useIngestionTenantContext } from 'containers/HarvesterSummaryTable/context/IngestionTenantContext';
import { getAppliedFilters } from 'containers/HarvesterSummaryTable/utils/filterConfig';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { useSummaryContext } from 'containers/HarvesterSummaryTable/context/SummaryContext';

const FilterButton: React.FC = () => {
  const { t } = useAuthenticationContext();
  const {
    actions: { openFilterSidebar, closeFilterSidebar },
    state: { appliedFilterState, visibility },
  } = useFilterSidebarState();
  const { tenantConfig } = useIngestionTenantContext();
  const { templateType } = useTabDataContext();
  const { sheetName } = useSummaryContext();

  const handleFilterToggle = useCallback(() => {
    if (visibility === 'CLOSED') {
      openFilterSidebar();
    } else {
      closeFilterSidebar();
    }
  }, [closeFilterSidebar, openFilterSidebar, visibility]);

  /**
   * Dont include smart filters here for Toolbar
   */
  const appliedFiltersForToolbar = useMemo(
    () => getAppliedFilters(appliedFilterState, tenantConfig, templateType, sheetName, t),
    [appliedFilterState, tenantConfig, templateType, sheetName, t],
  );

  const appliedFiltersCount = useMemo(() => {
    return (Object.keys(appliedFiltersForToolbar)?.length || 0).toString();
  }, [appliedFiltersForToolbar]);

  return (
    <Button
      onClick={handleFilterToggle}
      hierarchy='outlined-secondary'
      size='sm'
      iconRight={
        <Tag size='xxs' variant='primary'>
          {appliedFiltersCount}
        </Tag>
      }
      text={t('Filter', 'Filter')}
      iconLeft={<FunnelIcon />}
      className='mr-4	'
    />
  );
};

export default memo(FilterButton);
FilterButton.displayName = 'FilterButton';
