import { FilterMetaData, ResponseCurrentMatchingInfo, formatFilterKey } from '@cleartax/clear-recon-ui-core';
import React, { ReactNode } from 'react';
import { getDateFromReturnPeriod } from './dateUtils';

import * as Styles from 'recons/config/Styles.module.scss';

export const renderFilters = (
  filter: FilterMetaData,
  currentMatchingResponse: ResponseCurrentMatchingInfo,
): ReactNode => {
  const { filterKey = '', filterValues = [], filterType, filterValueStart = '', filterValueEnd = '' } = filter;
  switch (filterType) {
    case 'EXACT_MATCH':
    case 'MULTISELECT':
    case 'TEXT':
      if (filterKey === 'gstinNodeId') {
        return (
          <>
            <div>PAN</div>
            <p className={'filter-value'}>{currentMatchingResponse?.payload?.name}</p>
          </>
        );
      }
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            {filterValues.slice(0, 5).join(', ')}
            {filterValues.length > 5 ? <span className={Styles['highlight']}>+{filterValues.length - 5}</span> : ''}
          </p>
        </>
      );
    case 'DATE_RANGE':
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            Start: {new Date(filterValueStart).toLocaleDateString('en-GB')} - End:{' '}
            {new Date(filterValueEnd).toLocaleDateString('en-GB')}
          </p>
        </>
      );
    case 'RETURN_PERIOD_RANGE':
      return (
        <>
          <div>{formatFilterKey(filterKey)}</div>
          <p className={'filter-value'}>
            Start: {getDateFromReturnPeriod(filterValueStart)} - End: {getDateFromReturnPeriod(filterValueEnd)}
          </p>
        </>
      );
    default:
      return null;
  }
};
