import { If } from '@cleartax/mint';
import { PullRequest } from 'clients/clear-pull-orchestrator-api';

import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import React, { useCallback, useState, useMemo } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';
import { BusinessSelectionDrawer } from '..';
import * as Styles from './BusinessSelectionActionStyles.module.scss';

import { useHistory } from 'react-router-dom';
import { useQuery } from 'shared/hooks/useQuery';
import { useBusinessSelectionHeader } from './useBusinessSelectionHeader';
export const BusinessSelectionWithHeader = ({ tenant, pullStatusData, product }: any) => {
  const [open, setOpen] = useState(false);
  const history = useHistory();
  const { pathname, newQuery } = useQuery();
  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  const toggleDrawer = useCallback(() => {
    setOpen((prevData) => !prevData);
  }, [setOpen]);

  const pullRequestInfo = useMemo(
    () => pullStatusData?.data?.pullRequestInfo ?? ({} as PullRequest),
    [pullStatusData?.data?.pullRequestInfo],
  );
  useBusinessSelectionHeader(userGstinsData, pullRequestInfo, toggleDrawer);

  const selectedGstins = pullRequestInfo?.gstinNodeIds ?? [];
  const dateRange = pullRequestInfo?.returnPeriod ?? [];

  return (
    <div className={Styles['action']}>
      <If condition={open}>
        <BusinessSelectionDrawer
          product={product}
          isOpen={open}
          onClose={toggleDrawer}
          tenant={tenant}
          defaultSelectedValues={{
            returnPeriod: [dateRange[0], dateRange[dateRange.length - 1]],
            gstinNodeIds: selectedGstins,
          }}
          onSuccess={(activityId) => {
            toggleDrawer();
            const updatedQuery = newQuery({ dataPullActivityId: activityId });
            history.replace({
              pathname,
              search: updatedQuery,
            });
          }}
        />
      </If>
    </div>
  );
};
