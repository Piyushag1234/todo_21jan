import React from 'react';
import { Table, Empty, Spin } from 'antd';
import useBusinessMappingStore from '../../store';
import { TableRowData } from '../../types';
import { getBusinessMappingTableColumnConfig } from '../../config/columnConfig';
import * as styles from './BusinessMappingTable.module.scss';

const COLUMN_CONFIG = getBusinessMappingTableColumnConfig();

const BusinessMappingTable: React.FC = () => {
  const { filteredData, loading, searchText } = useBusinessMappingStore();

  return (
    <Spin spinning={loading} size="large" tip="Loading business hierarchy...">
      <div className={styles['spin-container']}>
        {filteredData.length === 0 ? (
          <Empty
            description={
              searchText ? 'No matching businesses found' : 'No businesses available'
            }
            className={styles['empty-state']}
          />
        ) : (
          <div className={styles['table-container']}>
            <Table<TableRowData>
              columns={COLUMN_CONFIG}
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
                expandedRowClassName: () => styles['expanded-row'],
                indentSize: 24,
                expandIcon: ({ expanded, onExpand, record }) => {
                  const hasChildren = record.children && record.children.length > 0;
                  const nodeType = record.nodeType || '';
                  const isPanLevel = nodeType.toUpperCase() === 'PAN';

                  return isPanLevel ? (
                    <button
                      className={styles['expand-button']}
                      onClick={(e) => hasChildren && onExpand(record, e as any)}
                      style={{
                        transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        opacity: hasChildren ? 1 : 0.5,
                        cursor: hasChildren ? 'pointer' : 'default',
                      }}
                    >
                      ▶
                    </button>
                  ) : null;
                },
              }}
            />
          </div>
        )}
      </div>
    </Spin>
  );
};

export default React.memo(BusinessMappingTable);
