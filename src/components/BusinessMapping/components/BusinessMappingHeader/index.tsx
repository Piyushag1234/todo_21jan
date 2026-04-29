import React from 'react';
import { Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useBusinessMappingContext } from '../../states';
import { BusinessMappingActionNames } from '../../states/actions';
import { filterHierarchyData } from '../../config/in/utils';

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
      <div>
        <h1 style={{ margin: '0 0 8px 0' }}>Business Mapping</h1>
        <p style={{ margin: '0 0 16px 0', color: '#666' }}>
          Map your PAN and GSTIN entities to ERP dimensions like Company Code, Profit Center, and Business Area.
        </p>
      </div>

      <div>
        <Input
          placeholder="Search here"
          prefix={<SearchOutlined />}
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          allowClear
          style={{ maxWidth: '400px' }}
        />
      </div>
    </Space>
  );
};

export default React.memo(BusinessMappingHeader);
