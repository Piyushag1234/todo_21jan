import React from 'react';
import { PageLayoutHeaders, Stack, StackDirection, TextField } from '@cleartax/mint';
import { SearchSmSLabelIcon } from '@cleartax/ct-icons';
import useBusinessMappingStore from '../../store';
import { filterHierarchyData } from '../../config/utils';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { searchText, allData, setSearchText, setFilteredData } = useBusinessMappingStore();

  const handleSearch = (value: string) => {
    setSearchText(value);
    setFilteredData(filterHierarchyData(allData, value));
  };

  return (
    <Stack direction={StackDirection.TopDown} className={styles['header-stack']}>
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
          value={searchText}
          onChange={handleSearch}
          iconLeft={<SearchSmSLabelIcon />}
          size="md"
          className={styles['search-input']}
        />
      </div>
    </Stack>
  );
};

export default React.memo(BusinessMappingHeader);
