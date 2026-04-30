import React from 'react';
import { Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { PageLayoutHeaders } from '@cleartax/mint';
import useBusinessMappingStore from '../../store';
import { filterHierarchyData } from '../../config/utils';
import * as styles from './BusinessMappingHeader.module.scss';

const BusinessMappingHeader: React.FC = () => {
  const { searchText, allData, setSearchText, setFilteredData } = useBusinessMappingStore();

  const handleSearch = (value: string) => {
    setSearchText(value);
    const filteredData = filterHierarchyData(allData, value);
    setFilteredData(filteredData);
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
