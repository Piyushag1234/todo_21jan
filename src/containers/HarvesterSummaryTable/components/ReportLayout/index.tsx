import React, { memo, useCallback, useMemo } from 'react';

import { If, Unless, Stack, StackDirection, TabPane, Tabs } from '@cleartax/mint';

import { useIngestionTenantContext } from '../../context/IngestionTenantContext';
import TabContent from '../TabContent';
import * as Styles from './ReportLayout.module.scss';
import { HarvesterSummaryTableProps } from 'containers/HarvesterSummaryTable/types';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';

const ReportLayout: React.FC<HarvesterSummaryTableProps> = (props) => {
  const { tenantConfig = {} } = useIngestionTenantContext();
  const { tabId: selectedTemplateTabId, setTabId } = useTabDataContext();

  const areTabsPresent = Object.keys(tenantConfig?.payload?.templateConfigMap || {}).length > 1;

  const tabChangeHandler = useCallback(
    (_: React.TouchEvent | KeyboardEvent | React.MouseEvent<HTMLDivElement>, tabId: number) => {
      if (selectedTemplateTabId !== tabId) {
        setTabId(tabId);
      }
    },
    [selectedTemplateTabId, setTabId],
  );

  const tabPanListEle = useMemo(() => {
    return Object.keys(tenantConfig?.payload?.templateConfigMap || {}).map((templateType, index) => {
      const tabName = tenantConfig?.payload?.templateConfigMap?.[templateType]?.displayName || templateType;
      return (
        <TabPane tab={tabName} key={index}>
          <TabContent {...props} key={index} />
        </TabPane>
      );
    });
  }, [props, tenantConfig?.payload?.templateConfigMap]);

  return (
    <>
      <If condition={areTabsPresent}>
        <Stack direction={StackDirection.TopDown}>
          <Tabs
            alignTabs='start'
            backgroundColor='default'
            nature='default'
            tabDirection='row'
            variant='boxed'
            defaultTab={selectedTemplateTabId}
            onTabChange={tabChangeHandler}
            tabClassName={Styles['tab']}
            contentClassName={Styles['tab-content']}
          >
            {tabPanListEle}
          </Tabs>
        </Stack>
      </If>
      <Unless condition={areTabsPresent}>
        <TabContent {...props} />
      </Unless>
    </>
  );
};

export default memo(ReportLayout);

ReportLayout.displayName = 'ReportLayout';
