import React from 'react';
import { Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import useBusinessMappingStore from '../../../../store';
import { TableRowData } from '../../../../types';
import * as styles from './ActionCell.module.scss';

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
    <div className={styles['action-cell']}>
      <Button
        icon={<EditOutlined />}
        onClick={handleEdit}
      >
        Edit
      </Button>
    </div>
  );
};

export default React.memo(ActionCell);
