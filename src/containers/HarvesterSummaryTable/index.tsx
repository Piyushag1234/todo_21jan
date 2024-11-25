import React, { memo, useCallback, useMemo } from 'react';

import { If, SideBarFilterVariants, Stack, StackDirection, Title, Unless, WithFilterSidebar } from '@cleartax/mint';

import Loader from './components/Loader';
import ReportLayout from './components/ReportLayout';
import AuthenticationProvider, { useAuthenticationContext } from './context/AuthenticationContext';
import IngestionTenantProvider, { useIngestionTenantContext } from './context/IngestionTenantContext';
import ReportDataProvider from './context/ReportDataContext';
import SummaryProvider, { useSummaryContext } from './context/SummaryContext';
import TabDataProvider, { useTabDataContext } from './context/TabDataContext';
import * as Styles from './HarvesterSummaryTable.module.scss';
import { HarvesterSummaryTableProps, HarvesterSummaryTableWrapperProps } from './types';
import { getFilterList } from './utils/filterConfig';
import { SmartFilterSidebarStateProvider } from './context/SmartFilterContext';
import { HeaderTimeFilterSidebarStateProvider } from './context/HeaderTimeFIlterContext';

const HarvesterSummaryTable: React.FC<HarvesterSummaryTableProps> = memo((props) => {
  const { pageHeader } = props;
  const { t } = useAuthenticationContext();
  const { fetchingTenantConfig, tenantConfig = {} } = useIngestionTenantContext();
  const { templateType, templateConfig } = useTabDataContext();
  const { sheetName } = useSummaryContext();

  const filterConfig = useMemo(
    () => getFilterList(tenantConfig, templateType, sheetName, t),
    [sheetName, t, templateType, tenantConfig],
  );

  const filterTextConfig = useMemo(
    () => ({
      clearAllButton: t('Clear All', 'Clear All'),
      filter: t('Filter', 'Filter'),
      applyFilterButton: t('Apply Filter', 'Apply Filter'),
      showAllButton: t('Show All', 'Show All'),
      showAppliedButton: t('Show Applied', 'Show Applied'),
    }),
    [t],
  );

  return (
    <div className={Styles['sidebar-wrapper']} key={templateType}>
      <HeaderTimeFilterSidebarStateProvider year={props.year} quarter={props.quarter}>
        <WithFilterSidebar
          config={filterConfig}
          initialState={templateConfig.initialFilterState}
          variant={props.filterVariant || SideBarFilterVariants.APPLY_BUTTON}
          filterTextConfig={filterTextConfig}
        >
          <SmartFilterSidebarStateProvider isEnabled={!!props.smartFilterEnabled}>
            <SummaryProvider
              key={templateType}
              templateType={templateType}
              refecthDataOnActivityTypes={props.refecthDataOnActivityTypes}
            >
              <ReportDataProvider>
                <Stack direction={StackDirection.TopDown} className='h-full overflow-hidden'>
                  <If condition={!!(pageHeader?.heading?.text || '')}>
                    <Stack className='p-3'>
                      <Title size='xl' text={pageHeader?.heading?.text || ''} />
                    </Stack>
                  </If>
                  <If condition={fetchingTenantConfig}>
                    <Loader />
                  </If>
                  <Unless condition={fetchingTenantConfig}>
                    <ReportLayout {...props} />
                  </Unless>
                </Stack>
              </ReportDataProvider>
            </SummaryProvider>
          </SmartFilterSidebarStateProvider>
        </WithFilterSidebar>
      </HeaderTimeFilterSidebarStateProvider>
    </div>
  );
});

HarvesterSummaryTable.displayName = 'HarvesterSummaryTable';

const HarvesterSummaryTableWrapper: React.FC<HarvesterSummaryTableWrapperProps> = (props) => {
  const {
    workspaceId,
    orgId,
    userId,
    tenant,
    mode,
    productName,
    businessHierarchyNodeIdList,
    businessHierarchyNodeType,
    t: translateFunc,
    templateConfigs = {},
    businessNodeIdentifiersList = [],
  } = props;

  const t = useCallback(
    (key: string, fallback: string) => (translateFunc ? translateFunc(key, fallback) : key),
    [translateFunc],
  );

  return (
    <AuthenticationProvider
      workspaceId={workspaceId}
      orgId={orgId}
      userId={userId}
      mode={mode}
      productName={productName}
      businessHierarchyNodeIdList={businessHierarchyNodeIdList}
      businessHierarchyNodeType={businessHierarchyNodeType}
      businessNodeIdentifiersList={businessNodeIdentifiersList}
      t={t}
    >
      <IngestionTenantProvider tenant={tenant}>
        <TabDataProvider templateConfigs={templateConfigs}>
          <HarvesterSummaryTable {...props} t={t} />
        </TabDataProvider>
      </IngestionTenantProvider>
    </AuthenticationProvider>
  );
};

export default memo(HarvesterSummaryTableWrapper);

HarvesterSummaryTableWrapper.displayName = 'HarvesterSummaryTableWrapper';
