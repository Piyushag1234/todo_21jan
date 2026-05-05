import React, { useState, useCallback, useMemo } from 'react';
import { PageLayoutHeaders, Stack, StackDirection, TextField } from '@cleartax/mint';
import { SearchSmSLabelIcon } from '@cleartax/ct-icons';
import debounce from 'lodash/debounce';
import useBusinessMappingStore from '../../store';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { searchText, setSearchText } = useBusinessMappingStore();
  const [inputValue, setInputValue] = useState(searchText);

  const debouncedSetSearchText = useMemo(() => debounce(setSearchText, 300), [setSearchText]);

  const handleSearch = useCallback((value: string) => {
    setInputValue(value);
    debouncedSetSearchText(value);
  }, [debouncedSetSearchText]);

  return (
    <div style={{ width: '100%' }}>
    <Stack direction={StackDirection.TopDown}>
      <PageLayoutHeaders
        headerProps={{
          heading: { text: 'Business Mapping' },
          subHeading: 'Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.',
        }}
      />
      <div className={styles['search-section']}>
        <TextField
          outline
          placeholder="Search here"
          value={inputValue}
          onChange={handleSearch}
          iconLeft={<SearchSmSLabelIcon />}
          size="md"
          className={styles['search-input']}
        />
      </div>
    </Stack>
    </div>
  );
};

export default React.memo(BusinessMappingHeader);
