import React from 'react';
import { Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import useBusinessMappingStore from '../../../../store';
import { TableRowData } from '../../../../types';

interface ActionCellProps {
  record: TableRowData;
}

const ActionCell: React.FC<ActionCellProps> = ({ record }) => {
  const { setEditState } = useBusinessMappingStore();

  const handleEdit = () => {
    setEditState({
      isOpen: true,
      record,
    });
  };

  return (
    <Button
      type="link"
      size="small"
      icon={<EditOutlined />}
      onClick={handleEdit}
    >
      Edit
    </Button>
  );
};

export default React.memo(ActionCell);
