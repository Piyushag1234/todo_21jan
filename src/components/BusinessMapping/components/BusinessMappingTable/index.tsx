import React from 'react';
import { MaxTable, If, Unless, FullPageLoader } from '@cleartax/mint';
import { ChevronRightSLabelIcon } from '@cleartax/ct-icons';
import useBusinessMappingStore, { useFilteredData } from '../../store';
import { TableRowData } from '../../types';
import { getBusinessMappingTableColumnConfig } from '../../config/columnConfig';
import * as styles from './BusinessMappingTable.module.scss';

interface BusinessMappingTableProps {
  isLoading: boolean;
}

interface ExpandIconProps {
  expanded: boolean;
  onExpand: (record: TableRowData, event: React.MouseEvent<HTMLElement>) => void;
  record: TableRowData;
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
              expandIcon: ({ expanded, onExpand, record }: ExpandIconProps) => {
                const hasChildren = record.children && record.children.length > 0;
                const isPanLevel = (record.nodeType || '').toUpperCase() === 'PAN';
                if (!isPanLevel) return null;
                return (
                  <span
                    role="button"
                    tabIndex={hasChildren ? 0 : -1}
                    className={[
                      styles['expand-button'],
                      expanded ? styles['expand-button-expanded'] : '',
                      !hasChildren ? styles['expand-button-disabled'] : '',
                    ].join(' ')}
                    onClick={(e) => hasChildren && onExpand(record, e)}
                  >
                    <ChevronRightSLabelIcon />
                  </span>
                );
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
