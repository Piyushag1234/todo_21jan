import { PlusBlueIcon, XIcon } from '@cleartax/icons';
import { Button, If, Tag, Text } from '@cleartax/mint';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';
import React, { useState } from 'react';
import { getDefaultFilter, isFilterValid } from './filter';
import * as Styles from './FilterComponent.module.scss';
import { FilterRowMemo } from './FilterRow';
import { LogicalOperatorListMemo } from './OperatorsList';
import { FilterContainerProps, FilterInputConfig, FilterInterface } from './types';
import { beforeCapture, Fallback } from 'shared/sentry';
import * as Sentry from '@sentry/react';
import { DATA_BROWSER_MATCH_CASE_BY_DEFAULT, useIsFeatureFlagEnabled } from 'utils/featureFlags';

const FilterContainer: React.FC<FilterContainerProps> = ({
  preAppliedFilters = [],
  open,
  onClose,
  onApply,
  columnSchema,
}) => {
  const [opArgs, setOpArgs] = useState<FilterInterface[]>(
    preAppliedFilters.length ? preAppliedFilters : [getDefaultFilter(LogicalOp.AND) as FilterInterface],
  );
  const [op, setOp] = useState<LogicalOp>(preAppliedFilters.length ? preAppliedFilters[0].logicalOp : LogicalOp.AND);
  const addFilter = () => {
    setOpArgs((prevOrgs) => [...prevOrgs, getDefaultFilter(op) as FilterInterface]);
  };
  const deleteOpArg = (idx: number) => {
    const updatedOpArgs = [...opArgs];
    updatedOpArgs.splice(idx, 1);
    setOpArgs(updatedOpArgs);
  };

  const updateOpArgs = (args: FilterInterface, idx: number) => {
    setOpArgs((prevOrgs) => {
      const newOrgs = [...prevOrgs];
      newOrgs[idx] = structuredClone(args);
      return newOrgs;
    });
  };

  const clearAll = () => {
    setOpArgs([]);
  };

  const onChangeOp = (op: LogicalOp) => {
    setOp(op);
    setOpArgs((prevOrgs) => {
      const newOrgs = prevOrgs.map((item) => {
        return {
          ...item,
          logicalOp: op,
        };
      });
      return newOrgs;
    });
  };

  const onSave = (opArgs: FilterInterface[]) => {
    const validFilters = opArgs.filter((opArg) => isFilterValid(opArg));
    onApply(validFilters);
    onClose();
  };

  return (
    <If condition={!!open}>
      <div className={`${Styles['filter-component']}`}>
        <div className={Styles['filter-header']}>
          <Text>Filters</Text>
          <XIcon className='cursor-pointer' height='20px' width='20px' onClick={onClose} />
        </div>
        <div className={Styles['filter-body']}>
          {opArgs.map((arg, idx) => {
            const { lhs } = { ...arg };

            return (
              <div className='py-2' key={`${idx}-${lhs.columnName}`}>
                <FilterRowMemo
                  updateOpArgs={updateOpArgs}
                  selectedOpArgs={arg}
                  idx={idx}
                  columnsSchema={columnSchema}
                  onDeleteRow={() => {
                    deleteOpArg(idx);
                  }}
                />
                {idx === 0 && <LogicalOperatorListMemo onChangeOp={onChangeOp} selectedOp={op} />}
                {idx !== 0 && <Tag variant='blue-grey'>{op}</Tag>}
              </div>
            );
          })}
          <Button
            className='p-2'
            iconLeft={<PlusBlueIcon height='10px' width='10px' />}
            hierarchy='text-primary'
            onClick={addFilter}
          >
            Add condition
          </Button>
        </div>
        <div className={Styles['filter-footer']}>
          <Button hierarchy='outlined-secondary' onClick={clearAll}>
            Clear all
          </Button>
          <Button onClick={() => onSave(opArgs)}>Save & Apply</Button>
        </div>
      </div>
    </If>
  );
};

const MemoizedFilterContainer = React.memo(FilterContainer);

export default Sentry.withErrorBoundary(MemoizedFilterContainer, {
  fallback: <Fallback />,
  beforeCapture,
});
