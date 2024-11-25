import { EinvDeleteIcon, SixDotsIcon } from '@cleartax/icons';
import { DropdownSelect, Stack, Text } from '@cleartax/mint';
import { ColumnSchema } from 'components/Filter/types';
import React, { useMemo } from 'react';

//styles
import { SortOrderButton } from './SortOrderButton';
import * as Styles from './SortPanelStyles.module.scss';

export interface SortOrderRowProps {
  schema: ColumnSchema;
  onDelete: () => void;
  selectedOptions: string[];
  index: number;
  onOptionChange: (index: number, option: string) => void;
  sortPairs: { id: string; desc: boolean }[];
  setSortPairs: React.Dispatch<React.SetStateAction<{ id: string; desc: boolean }[]>>;
  sortBlockedColumns?: string[];
}

const SortOrderRow: React.FC<SortOrderRowProps> = ({
  schema,
  onDelete,
  selectedOptions,
  index,
  onOptionChange,
  sortPairs,
  setSortPairs,
  sortBlockedColumns,
}) => {
  const options = useMemo(() => Object.keys(schema), [schema]);

  const availableOptions = useMemo(() => {
    return options.filter(
      (option) =>
        (!selectedOptions.includes(option) || selectedOptions[index] === option) &&
        (!sortBlockedColumns || !sortBlockedColumns.includes(option)),
    );
  }, [options, selectedOptions, index, sortBlockedColumns]);

  const handleOptionChange = (id: string) => {
    const newSortPairs = sortPairs.slice();
    newSortPairs[index] = { id, desc: true };
    setSortPairs(newSortPairs);

    onOptionChange(index, id);
  };

  const handleSortDirChange = (desc: boolean) => {
    const newSortPairs = sortPairs.slice();
    newSortPairs[index] = {
      ...newSortPairs[index],
      desc: desc,
    };
    setSortPairs(newSortPairs);
  };

  const selectedDisplayName = useMemo(() => {
    const selectedColumn = schema[sortPairs[index]?.id || ''];
    return selectedColumn ? selectedColumn.displayName : 'Select Column';
  }, [schema, sortPairs, index]);

  const dropDownOptions = (
    <DropdownSelect
      defaultValue={selectedDisplayName || 'Select Column'}
      className={Styles['sort-drop-down-val-options']}
    >
      {({ onChange }) => (
        <div className={Styles['sort-options-drop-down-panel']}>
          {availableOptions.map((val, idx) => (
            <Stack
              key={idx}
              onClick={() => {
                onChange(schema[val].displayName);
                handleOptionChange(val);
              }}
              className={Styles['drop-down-sort-panel-options-values']}
            >
              <Text size='small' className={Styles['drop-down-sort-panel-options-text']}>
                {schema[val].displayName}
              </Text>
            </Stack>
          ))}
        </div>
      )}
    </DropdownSelect>
  );

  return (
    <div className={Styles['sort-row-wrapper']}>
      <SixDotsIcon className={Styles['sort-six-dot-icon']} />
      {dropDownOptions}
      <div className={Styles['sort-button-wrapper']}>
        <SortOrderButton
          desc={Boolean(sortPairs[index]?.desc)}
          onSortChange={() => {
            handleSortDirChange(!Boolean(sortPairs[index]?.desc));
          }}
          index={index}
        />
      </div>

      <EinvDeleteIcon className={Styles['row-delete-icon']} onClick={onDelete} data-testid='delete-icon' />
    </div>
  );
};

export default React.memo(SortOrderRow);
