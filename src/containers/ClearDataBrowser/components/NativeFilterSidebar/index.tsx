import React, { useMemo } from 'react';
import { FilterSidebar } from '@cleartax/mint';
import { FitlerStateType, FilterTextConfig } from '@cleartax/mint/lib/types/FilterSidebar/types';

import * as Styles from './NativeFilterSidebar.module.scss';
import { SideBarFilterVariants } from '@cleartax/mtsg-ui';
import { NativeFilterSidebarWrapperProps } from './types';
import { getFilterMapping } from './filterMapping';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { useFilterConfig } from 'containers/ClearDataBrowser/queries/tableV2Controller';
import { createFilterSidebarConfig } from './createFilterConfig';
import { useDataBrowserTableState } from 'containers/ClearDataBrowser/state';
import { TableActions } from 'containers/ClearDataBrowser/state/actions';

const NativeFilterSidebarWrapper: React.FC<NativeFilterSidebarWrapperProps> = ({
  isOpen,
  columnSchema,
  tenant,
  dataType,
  idempotentKey,
  onClose,
}) => {
  const { dispatchDataBrowserTableState } = useDataBrowserTableState();
  const visibility = isOpen ? 'OPEN' : 'CLOSED';

  const filterTextConfig: FilterTextConfig = {
    clearAllButton: 'Clear All',
    resetButton: 'Reset',
    applyFilterButton: 'Apply',
    showAllButton: 'Show All',
    showAppliedButton: 'Show Applied',
  };

  const xOrganisationId = getOrgIdFromStorage();
  const xWorkspaceId = getWorkspaceIdFromStorage();

  const isIdpKeyActive = idempotentKey ? true : false;

  const {
    data: filterConfigData,
    isFetching,
    isError,
  } = useFilterConfig({
    xOrganisationId,
    xWorkspaceId,
    xTenantName: tenant,
    dataType,
    idempotentKey: isIdpKeyActive ? idempotentKey : undefined,
  });

  const filterConfig = useMemo(() => createFilterSidebarConfig(filterConfigData?.data), [filterConfigData?.data]);
  const onApplyClick = (filterState: FitlerStateType) => {
    const filter = getFilterMapping(filterState, columnSchema);
    dispatchDataBrowserTableState({
      type: TableActions.UPDATE_TABLE_FILTER,
      tableFilter: filter,
    });
    onClose();
  };
  return (
    <div className={Styles['sidebar-wrapper']}>
      <FilterSidebar
        config={filterConfig}
        filterTextConfig={filterTextConfig}
        onApplyClick={onApplyClick}
        visibility={visibility}
        alwaysEnableApplyButton={true}
        variant={SideBarFilterVariants.APPLY_BUTTON}
        onDrawerClose={onClose}
      />
    </div>
  );
};

export default NativeFilterSidebarWrapper;
