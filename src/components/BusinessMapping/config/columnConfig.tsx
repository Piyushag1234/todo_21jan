import React from 'react';
import { MaxColumnProps } from '@cleartax/mint';
import { TableRowData } from '../types';
import NameCell from '../components/BusinessMappingTable/components/NameCell';
import TextCell from '../components/BusinessMappingTable/components/TextCell';
import TypeCell from '../components/BusinessMappingTable/components/TypeCell';
import MappingCell from '../components/BusinessMappingTable/components/MappingCell';
import ActionCell from '../components/BusinessMappingTable/components/ActionCell';

export const getBusinessMappingTableColumnConfig = (
  expandedRowKeys: string[],
  onExpand: (expanded: boolean, record: TableRowData) => void,
): MaxColumnProps<TableRowData>[] => {
  return [
    {
      title: 'NAME',
      dataIndex: 'name',
      key: 'name',
      width: '25%',
      render: (text: string, record) => (
        <NameCell
          name={text}
          record={record}
          isExpanded={expandedRowKeys.includes(record.key)}
          onToggleExpand={(expanded) => onExpand(expanded, record)}
        />
      ),
    },
    {
      title: 'PAN > GSTIN',
      key: 'panGstin',
      width: '15%',
      render: (_, record) => <TextCell record={record} />,
    },
    {
      title: 'TYPE',
      dataIndex: 'dataType',
      key: 'dataType',
      width: '15%',
      render: (text: string, record) => <TypeCell type={text} record={record} />,
    },
    {
      title: 'MAPPING',
      key: 'mapping',
      width: '25%',
      render: (_, record) => <MappingCell mappings={record.mappings} />,
    },
    {
      title: 'ACTION',
      key: 'action',
      width: '10%',
      align: 'center',
      fixed: 'right',
      render: (_, record) => <ActionCell record={record} />,
    },
  ];
};
