import React from 'react';
import { Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { PageLayoutHeaders } from '@cleartax/mint';
import { useBusinessMappingContext } from '../../states';
import { BusinessMappingActionNames } from '../../states/actions';
import { filterHierarchyData } from '../../config/in/utils';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { businessMappingState, dispatchBusinessMappingState } = useBusinessMappingContext();
  const { searchText, allData } = businessMappingState;

  const handleSearch = (value: string) => {
    dispatchBusinessMappingState({
      type: BusinessMappingActionNames.UPDATE_SEARCH_TEXT,
      searchText: value,
    });

    const filteredData = filterHierarchyData(allData, value);
    dispatchBusinessMappingState({
      type: BusinessMappingActionNames.UPDATE_FILTERED_DATA,
      filteredData,
    });
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">
      <PageLayoutHeaders
        headerProps={{
          heading: { text: 'Business Mapping' },
          subHeading: 'Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.',
        }}
      />

      <div className={styles['search-section']}>
        <Input
          placeholder="Search here"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          allowClear
          className={styles['search-input']}
        />
      </div>
    </Space>
  );
};

export default React.memo(BusinessMappingHeader);
