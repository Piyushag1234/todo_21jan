import React from 'react';
import { Button } from '@cleartax/mint';
import { EditIcon } from '@cleartax/icons';
import useBusinessMappingStore from '../../../../store';
import { TableRowData } from '../../../../types';
import * as styles from './ActionCell.module.scss';

interface ActionCellProps {
  record: TableRowData;
}

const ActionCell: React.FC<ActionCellProps> = ({ record }) => {
  const { setEditState } = useBusinessMappingStore();

  const handleEdit = () => {
    setEditState({ isOpen: true, record });
  };

  return (
    <div className={styles['action-cell']}>
      <Button
        hierarchy="outlined-secondary"
        size="sm"
        iconLeft={<EditIcon height="14" width="14" />}
        onClick={handleEdit}
        className={styles['edit-btn']}
      >
        Edit
      </Button>
    </div>
  );
};

export default React.memo(ActionCell);
