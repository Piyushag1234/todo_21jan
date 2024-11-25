import React from 'react';
import { DropdownSelect, Text } from '@cleartax/mint';
import { ColumnsListProps } from './types';

const ColumnsList: React.FC<ColumnsListProps> = ({ columnsSchema = {}, onChangeLhs, selectedLhs }) => {
  const columnsKeys = React.useMemo(() => Object.keys(columnsSchema), [columnsSchema]);

  if (columnsKeys.length === 0) {
    return null;
  }

  return (
    <DropdownSelect
      defaultValue={selectedLhs?.columnName ? columnsSchema[selectedLhs.columnName].displayName : 'Select Column'}
      className='w-full'
    >
      {({ onChange }) => {
        return (
          <>
            {columnsKeys.map((column) => (
              <div
                key={column}
                className='py-2 px-4 cursor-pointer hover:bg-gray-100'
                onClick={() => {
                  onChange(columnsSchema[column].displayName);
                  onChangeLhs(column, columnsSchema[column].columnDataType); // REMOVE THIS ANY and Fix Type
                }}
              >
                <Text size='xsmall'>{columnsSchema[column].displayName}</Text>
              </div>
            ))}
          </>
        );
      }}
    </DropdownSelect>
  );
};

export default React.memo(ColumnsList);
