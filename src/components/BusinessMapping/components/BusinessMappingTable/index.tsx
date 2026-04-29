import React from 'react';
import { Table, Empty, Spin } from 'antd';
import { useBusinessMappingContext } from '../../states';
import { TableRowData } from '../../types';
import * as styles from './BusinessMappingTable.module.scss';

const BusinessMappingTable: React.FC = () => {
  const { businessMappingState, columnConfig } = useBusinessMappingContext();
  const { filteredData, loading } = businessMappingState;

  return (
    <Spin spinning={loading} size="large" tip="Loading business hierarchy...">
      <div className={styles['spin-container']}>
        {filteredData.length === 0 ? (
          <Empty
            description={
              businessMappingState.searchText ? 'No matching businesses found' : 'No businesses available'
            }
            className={styles['empty-state']}
          />
        ) : (
          <div className={styles['table-container']}>
            <Table<TableRowData>
              columns={columnConfig}
              dataSource={filteredData}
              rowKey="key"
              pagination={{
                pageSize: 20,
                showSizeChanger: true,
                showQuickJumper: true,
                showTotal: (total) => `Total ${total} businesses`,
              }}
              scroll={{ x: 1400 }}
              bordered={false}
              expandable={{
                defaultExpandedRowKeys: [],
              }}
            />
          </div>
        )}
      </div>
    </Spin>
  );
};

export default React.memo(BusinessMappingTable);
