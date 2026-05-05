import React from 'react';
import { MaxTable, If, Unless, FullPageLoader } from '@cleartax/mint';
import useBusinessMappingStore, { useFilteredData } from '../../store';
import { TableRowData } from '../../types';
import { getBusinessMappingTableColumnConfig } from '../../config/columnConfig';
import * as styles from './BusinessMappingTable.module.scss';

interface BusinessMappingTableProps {
  isLoading: boolean;
}

const COLUMN_CONFIG = getBusinessMappingTableColumnConfig();

const BusinessMappingTable: React.FC<BusinessMappingTableProps> = ({ isLoading }) => {
  const filteredData = useFilteredData();
  const { searchText } = useBusinessMappingStore();

  return (
    <div className={styles['table-container']}>
      <If condition={isLoading}>
        <div className={styles['spin-container']}>
          <FullPageLoader />
        </div>
      </If>
      <Unless condition={isLoading}>
        <MaxTable<TableRowData>
          columns={COLUMN_CONFIG}
          data={filteredData}
          configuration={{
            rowKey: 'key',
            scroll: { x: 1400 },
            bordered: false,
            pagination: {
              pageSize: 20,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total: number) => `Total ${total} businesses`,
            },
            expandable: {
              defaultExpandedRowKeys: [],
              expandedRowClassName: () => styles['expanded-row'],
              indentSize: 24,
              expandIcon: ({ expanded, onExpand, record }: any) => {
                const hasChildren = record.children && record.children.length > 0;
                const isPanLevel = (record.nodeType || '').toUpperCase() === 'PAN';
                return isPanLevel ? (
                  <button
                    className={styles['expand-button']}
                    onClick={(e) => hasChildren && onExpand(record, e)}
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
            },
            locale: {
              emptyText: searchText ? 'No matching businesses found' : 'No businesses available',
            },
          }}
        />
      </Unless>
    </div>
  );
};

export default React.memo(BusinessMappingTable);
