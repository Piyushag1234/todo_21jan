import React from 'react';
//components
import Actions from 'containers/ClearDataBrowser/components/Actions/Actions';
import { Button, If, Stack } from '@cleartax/mint';
import { FunnelIcon } from '@cleartax/icons';

//types
import { HeaderProps } from './types';

//styles
import * as Styles from './HeaderStyles.module.scss';

const Header: React.FC<HeaderProps> = ({
  filterProps,
  actionProps,
  tableDataLoaded,
  customTimeComponent,
  baseFilters,
}) => {
  const { showTableFilter = true, onFilterClick } = filterProps;

  return (
    <div>
      <div className={Styles['header-container']}>
        <Stack className={Styles['header-row']}>
          <If condition={showTableFilter && tableDataLoaded}>
            <div>
              <Button
                onClick={onFilterClick}
                text='Filter'
                size='sm'
                hierarchy={'outlined-secondary'}
                iconLeft={<FunnelIcon className={`filter-button`} />}
                className={`filter-button`}
              />
            </div>
          </If>
          <div className={Styles['header-row-right-aligned']}>
            <div className={Styles['action-btn-aligned']}>
              <If condition={!!customTimeComponent}>{customTimeComponent}</If>
              <Actions {...actionProps} baseFilters={baseFilters} />
            </div>
          </div>
        </Stack>
      </div>
    </div>
  );
};

export default React.memo(Header);
