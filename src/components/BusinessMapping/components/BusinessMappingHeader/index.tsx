import React from 'react';
import { PageLayoutHeaders, Stack, StackDirection, Text, TextField } from '@cleartax/mint';
import { SearchSmSLabelIcon } from '@cleartax/ct-icons';
import useBusinessMappingStore from '../../store';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { searchText, setSearchText } = useBusinessMappingStore();

  return (
    <Stack direction={StackDirection.TopDown} className={styles['header-stack']}>
      <PageLayoutHeaders
        headerProps={{
          heading: { text: 'Business Mapping' },
        }}
      />
      <Text className={styles['sub-heading']}>
        Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.
      </Text>
      <div className={styles['search-section']}>
        <TextField
          outline
          placeholder="Search here"
          value={searchText}
          onChange={setSearchText}
          iconLeft={<SearchSmSLabelIcon />}
          size="md"
          className={styles['search-input']}
        />
      </div>
    </Stack>
  );
};

export default React.memo(BusinessMappingHeader);
