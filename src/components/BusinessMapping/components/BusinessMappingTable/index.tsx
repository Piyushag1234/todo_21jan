import React, { useState } from 'react';
import { Table, Empty, Spin } from 'antd';
import useBusinessMappingStore from '../../store';
import { TableRowData } from '../../types';
import * as styles from './BusinessMappingTable.module.scss';

const BusinessMappingTable: React.FC = () => {
  const { filteredData, loading, columnConfig, searchText } = useBusinessMappingStore();
  const [expandingKey, setExpandingKey] = useState<string | null>(null);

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
                expandedRowClassName: () => styles['expanded-row'],
                indentSize: 24,
                expandIcon: ({ expanded, onExpand, record }) => {
                  const hasChildren = record.children && record.children.length > 0;
                  const nodeType = record.nodeType || '';
                  const isPanLevel = nodeType.toUpperCase() === 'PAN';
                  const isExpanding = expandingKey === record.key;

                  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
                    if (!hasChildren) return;
                    setExpandingKey(expanded ? null : record.key);
                    onExpand(record, e as any);
                    setTimeout(() => setExpandingKey(null), 1000);
                  };

                  return isPanLevel ? (
                    <button
                      className={styles['expand-button']}
                      onClick={handleClick}
                      style={{
                        transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        opacity: hasChildren ? 1 : 0.5,
                        cursor: hasChildren ? 'pointer' : 'default',
                      }}
                    >
                      {isExpanding ? (
                        <Spin size="small" style={{ marginRight: '4px' }} />
                      ) : (
                        '▶'
                      )}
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
