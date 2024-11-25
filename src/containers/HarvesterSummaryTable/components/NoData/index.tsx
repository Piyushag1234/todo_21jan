import React, { memo, useCallback, useMemo } from 'react';

import { Body, Button, If, Stack, StackDirection, useFilterSidebarState } from '@cleartax/mint';
import cx from 'classnames';

import * as Styles from './NoData.module.scss';
import { NoDataProps } from './types';
import { useTabDataContext } from 'containers/HarvesterSummaryTable/context/TabDataContext';
import { useSummaryContext } from 'containers/HarvesterSummaryTable/context/SummaryContext';
import { getFilterPayload } from 'containers/HarvesterSummaryTable/utils/filterConfig';
import { useIngestionTenantContext } from 'containers/HarvesterSummaryTable/context/IngestionTenantContext';
import { useSmartFilterState } from 'containers/HarvesterSummaryTable/context/SmartFilterContext';
import { useHeaderTimeFilterState } from 'containers/HarvesterSummaryTable/context/HeaderTimeFIlterContext';

const NoData: React.FC<NoDataProps> = ({
  noDataImg,
  title = 'No data available',
  description,
  primaryButton,
  secondaryButton,
  interactionCallbacks,
  classNames = '',
}) => {
  const { tenantConfig } = useIngestionTenantContext();
  const { templateType } = useTabDataContext();
  const { sheetName } = useSummaryContext();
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

  const {
    src = 'https://assets.clear.in/cleartax/images/1701761764_invoicefoldernodata.png',
    width = 134,
    height = 156,
  } = noDataImg || {};

  const onPrimaryButtonClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (primaryButton?.onClickCallback) primaryButton.onClickCallback();
      else {
        const primaryButtonOnClick = interactionCallbacks?.[primaryButton?.onClickCallbackKey || ''];
        primaryButtonOnClick &&
          primaryButtonOnClick(
            { filterState: getFilterPayload(totalFilters, tenantConfig, templateType, sheetName) },
            e,
          );
      }
    },
    [totalFilters, interactionCallbacks, primaryButton, sheetName, templateType, tenantConfig],
  );

  const onSecondaryButtonClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (secondaryButton?.onClickCallback) secondaryButton.onClickCallback();
      else {
        const secondaryButtonOnClick = interactionCallbacks?.[secondaryButton?.onClickCallbackKey || ''];
        secondaryButtonOnClick &&
          secondaryButtonOnClick(
            { filterState: getFilterPayload(totalFilters, tenantConfig, templateType, sheetName) },
            e,
          );
      }
    },
    [totalFilters, interactionCallbacks, secondaryButton, sheetName, templateType, tenantConfig],
  );

  return (
    <Stack
      direction={StackDirection.TopDown}
      className={`w-full justify-center	items-center mb-2 ${Styles['no-data-container']} ${cx({
        [classNames]: !!classNames,
      })}`}
    >
      <img src={src} width={width} height={height} className='mb-2' />
      <Body text={title} size='lg' className={Styles['title']} />
      <If condition={!!description}>
        <Body text={description} size='sm' className={Styles['deescription']} />
      </If>
      <Stack className='mt-2'>
        {primaryButton && (
          <Button
            hierarchy={primaryButton.hierarchy || 'filled-primary'}
            text={primaryButton.text}
            onClick={onPrimaryButtonClick}
            iconLeft={primaryButton.iconLeft}
            iconRight={primaryButton.iconRight}
            size='sm'
          />
        )}
        {secondaryButton && (
          <Button
            hierarchy={secondaryButton.hierarchy || 'text-primary'}
            text={secondaryButton.text}
            onClick={onSecondaryButtonClick}
            iconLeft={secondaryButton.iconLeft}
            iconRight={secondaryButton.iconRight}
            size='sm'
          />
        )}
      </Stack>
    </Stack>
  );
};

export default memo(NoData);

NoData.displayName = 'NoData';
