import React, { useState, useCallback, useMemo } from 'react';
import { MaxTable, If, Unless, FullPageLoader } from '@cleartax/mint';
import { useFilteredData } from '../../store';
import useBusinessMappingStore from '../../store';
import { TableRowData } from '../../types';
import { getBusinessMappingTableColumnConfig } from '../../config/columnConfig';
import * as styles from './BusinessMappingTable.module.scss';

interface BusinessMappingTableProps {
  isLoading: boolean;
  scrollHeight: number;
}

const BusinessMappingTable: React.FC<BusinessMappingTableProps> = ({ isLoading, scrollHeight }) => {
  const filteredData = useFilteredData();
  const { searchText } = useBusinessMappingStore();
  const [expandedRowKeys, setExpandedRowKeys] = useState<string[]>([]);

  const handleExpand = useCallback((expanded: boolean, record: TableRowData) => {
    setExpandedRowKeys((prev) =>
      expanded ? [...prev, record.key] : prev.filter((k) => k !== record.key)
    );
  }, []);

  const columnConfig = useMemo(
    () => getBusinessMappingTableColumnConfig(expandedRowKeys, handleExpand),
    [expandedRowKeys, handleExpand]
  );

  return (
    <div className={styles['table-container']}>
      <If condition={isLoading}>
        <div className={styles['spin-container']}>
          <FullPageLoader />
        </div>
      </If>
      <Unless condition={isLoading}>
        <MaxTable<TableRowData>
          columns={columnConfig}
          data={filteredData}
          configuration={{
            rowKey: (record: TableRowData) => record.key,
            scroll: { x: 1400, y: scrollHeight },
            expandable: {
              expandedRowKeys,
              onExpand: handleExpand,
              expandedRowClassName: () => styles['expanded-row'],
              indentSize: 0,
              expandIcon: () => null,
            },
            emptyText: searchText ? 'No matching businesses found' : 'No businesses available',
          }}
        />
      </Unless>
    </div>
  );
};

export default React.memo(BusinessMappingTable);
