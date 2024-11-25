import { Button } from '@cleartax/mint';
import React from 'react';
import * as SortOrderButtonStyles from './SortOrdeButton.module.scss';
import { SORT_ASCENDING_ICON, SORT_DESCENDING_ICON } from './constants';
export const SortOrderButton: React.FC<{ desc: boolean; index: number; onSortChange: () => void }> = ({
  desc,
  index,
  onSortChange,
}) => {
  return (
    <Button
      className={SortOrderButtonStyles['sort-order-button']}
      onClick={() => {
        onSortChange();
      }}
      iconLeft={
        desc ? (
          <SORT_DESCENDING_ICON data-testid={`sort-desc-icon-${index}`} width='16px' height='16px' />
        ) : (
          <SORT_ASCENDING_ICON data-testid={`sort-asc-icon-${index}`} width='16px' height='16px' />
        )
      }
      text={desc ? 'Descending' : 'Ascending'}
      size='sm'
      hierarchy='outlined-secondary'
    ></Button>
  );
};
