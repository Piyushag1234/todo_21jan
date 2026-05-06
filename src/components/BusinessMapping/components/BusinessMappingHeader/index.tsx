import React, { useState, useMemo } from 'react';
import debounce from 'lodash/debounce';
import { Stack, StackDirection, Text, TextField } from '@cleartax/mint';
import { SearchSmSLabelIcon } from '@cleartax/ct-icons';
import useBusinessMappingStore from '../../store';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { searchText, setSearchText } = useBusinessMappingStore();
  const [inputValue, setInputValue] = useState(searchText);

  const debouncedSetSearchText = useMemo(
    () => debounce(setSearchText, 300),
    [setSearchText]
  );

  const handleChange = (value: string) => {
    setInputValue(value);
    debouncedSetSearchText(value);
  };

  return (
    <Stack direction={StackDirection.TopDown} className={styles['header-stack']}>
      <Text className={styles['heading']}>Business Mapping</Text>
      <Text className={styles['sub-heading']}>
        Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.
      </Text>
      <div className={styles['search-section']}>
        <TextField
          outline
          placeholder="Search here"
          value={inputValue}
          onChange={handleChange}
          iconLeft={<SearchSmSLabelIcon />}
          size="md"
          className={styles['search-input']}
        />
      </div>
    </Stack>
  );
};

export default React.memo(BusinessMappingHeader);
