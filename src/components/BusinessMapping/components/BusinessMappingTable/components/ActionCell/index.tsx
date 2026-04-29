import React from 'react';
import { Button } from 'antd';
import { EditOutlined } from '@ant-design/icons';
import { useBusinessMappingContext } from '../../../../states';
import { BusinessMappingActionNames } from '../../../../states/actions';
import { TableRowData } from '../../../../types';

interface ActionCellProps {
  record: TableRowData;
}

const ActionCell: React.FC<ActionCellProps> = ({ record }) => {
  const { dispatchBusinessMappingState } = useBusinessMappingContext();

  const handleEdit = () => {
    dispatchBusinessMappingState({
      type: BusinessMappingActionNames.UPDATE_EDIT_STATE,
      editState: {
        isOpen: true,
        record,
      },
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
