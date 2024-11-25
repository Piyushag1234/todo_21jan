import { useEffect, useMemo } from 'react';

import { FILTER_ACTIONS, useFilterSidebarState } from '@cleartax/mint';
import omit from 'lodash/omit';
import qs from 'qs';
import { useHistory, useLocation } from 'react-router-dom';

export const useHarvesterTableQueryParams = (): void => {
  const { search, pathname } = useLocation();
  const history = useHistory();

  const queryObject = useMemo(() => qs.parse(search, { ignoreQueryPrefix: true }), [search]);

  const activityId = queryObject?.activityId?.toString();

  /**
   * Remove fields from search query
   */
  const newQueryObject = omit(queryObject, ['activityId', 'harvesterIngestionActivityId']);
  const queryString = qs.stringify(newQueryObject, {});

  const {
    actions: { filterDispatch },
  } = useFilterSidebarState();

  useEffect(() => {
    const idFilter = {
      type: FILTER_ACTIONS.INITIALIZE_FILTER,
      initialState: {},
    };
    filterDispatch(idFilter);
  }, [filterDispatch, history, pathname, queryString, activityId]);
};
