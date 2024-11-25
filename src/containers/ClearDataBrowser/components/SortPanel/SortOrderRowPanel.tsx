import * as React from 'react';
import SortOrderRow from './SortOrderRow';
import { Button, If, Unless, Text } from '@cleartax/mint';
import { PlusFillIcon } from '@cleartax/icons';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { ColumnSchema } from 'components/Filter/types';
import { reorder } from './utils';
import * as Styles from './SortPanelStyles.module.scss';

export interface SortOrderRowPanelProps {
  schema: ColumnSchema;
  sortPairs: { id: string; desc: boolean }[];
  setSortPairs: React.Dispatch<React.SetStateAction<{ id: string; desc: boolean }[]>>;
  sortBlockedColumns?: string[];
}

export const SortOrderRowPanel: React.FC<SortOrderRowPanelProps> = ({
  schema,
  sortPairs,
  setSortPairs,
  sortBlockedColumns,
}) => {
  const [rows, setRows] = React.useState<number[]>(sortPairs.length > 0 ? sortPairs.map((_, index) => index) : []);
  const allOptions = React.useMemo(() => Object.keys(schema), [schema]);
  const [selectedOptions, setSelectedOptions] = React.useState<string[]>(sortPairs.map((sortPair) => sortPair.id)); // Track selected options
  const addRow = () => {
    const newIndex = sortPairs.length;
    setRows((prevRows) => [...prevRows, newIndex]);

    setSortPairs((prevSortPairs) => [
      ...prevSortPairs,
      { id: '', desc: true }, // Add a default empty sort pair
    ]);

    setSelectedOptions((prevSelectedOptions) => [...prevSelectedOptions, '']);
  };
  const isAllOptionsSelected = React.useMemo(() => {
    return allOptions.every((option) => selectedOptions.includes(option));
  }, [allOptions, selectedOptions]);

  const isAllOptionsBlocked = React.useMemo(() => {
    return allOptions.every((option) => sortBlockedColumns && sortBlockedColumns.includes(option));
  }, [allOptions, sortBlockedColumns]);

  const deleteRow = (index: number) => {
    setRows((prevRows) => prevRows.filter((_, i) => i !== index));
    setSelectedOptions((prevSelectedOptions) => prevSelectedOptions.filter((_, i) => i !== index));
    setSortPairs((prevSortPairs) => prevSortPairs.filter((_, i) => i !== index));
  };
  const handleOptionChange = (index: number, option: string) => {
    setSelectedOptions((prevSelectedOptions) => {
      const newSelectedOptions = [...prevSelectedOptions];
      newSelectedOptions[index] = option;
      return newSelectedOptions;
    });
  };
  const handleOnDragEnd = (result: any) => {
    if (!result.destination) return; // Dropped outside the list

    setRows((prevRows) => reorder(prevRows, result.source.index, result.destination.index));
    // Also update selectedOptions, sortPairs to maintain order
    setSelectedOptions((prevSelectedOptions) =>
      reorder(prevSelectedOptions, result.source.index, result.destination.index),
    );
    setSortPairs((prevSortPairs) => reorder(prevSortPairs, result.source.index, result.destination.index));
  };
  return (
    <div className='sort-component-wrapper'>
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId='sort-rows'>
          {(provided: any) => (
            <div {...provided.droppableProps} ref={provided.innerRef}>
              {rows.map((rowNumber, idx) => (
                <Draggable key={rowNumber} draggableId={rowNumber.toString()} index={idx}>
                  {(provided: any) => (
                    <div ref={provided.innerRef} {...provided.draggableProps} {...provided.dragHandleProps}>
                      <SortOrderRow
                        key={rowNumber}
                        schema={schema}
                        onDelete={() => deleteRow(idx)}
                        selectedOptions={selectedOptions}
                        index={idx}
                        onOptionChange={handleOptionChange}
                        sortPairs={sortPairs}
                        setSortPairs={setSortPairs}
                        sortBlockedColumns={sortBlockedColumns}
                      />
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
      <div>
        <Unless condition={isAllOptionsSelected || isAllOptionsBlocked}>
          <Button
            hierarchy={'text-tertiary'}
            className={Styles['add-new-sort-btn']}
            iconLeft={<PlusFillIcon className={Styles['add-row-svg']} />}
            onClick={addRow}
          >
            <span className={Styles['add-row-text']}>Add new sort</span>
          </Button>
        </Unless>
        <If condition={isAllOptionsSelected}>
          <Text className={Styles['no-available-option-text']}>All available columns are already added</Text>
        </If>
        <If condition={isAllOptionsBlocked}>
          <Text className={Styles['no-available-option-text']}>No columns available for sorting</Text>
        </If>
      </div>
    </div>
  );
};
