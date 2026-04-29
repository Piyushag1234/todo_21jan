import React, { useState } from 'react';
import { Drawer, Button, Space, Typography } from 'antd';
import { useBusinessMappingContext } from '../../states';
import { BusinessMappingActionNames } from '../../states/actions';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import RuleBuilder from '../RuleBuilder';

const EditMappingDrawer: React.FC = () => {
  const { businessMappingState, dispatchBusinessMappingState } = useBusinessMappingContext();
  const { saveMapping } = useSaveBusinessMapping();
  const { editState } = businessMappingState;
  const [editingMappings, setEditingMappings] = useState<Record<string, any>>({});

  const handleClose = () => {
    dispatchBusinessMappingState({
      type: BusinessMappingActionNames.UPDATE_EDIT_STATE,
      editState: {
        isOpen: false,
        record: null,
      },
    });
  };

  const handleSave = async () => {
    if (editState.record) {
      await saveMapping(editState.record, editingMappings);
    }
  };

  React.useEffect(() => {
    if (editState.isOpen && editState.record) {
      setEditingMappings(editState.record.mappings || {});
    }
  }, [editState.isOpen, editState.record]);

  return (
    <Drawer
      title="Edit mapping rules"
      placement="right"
      width={700}
      onClose={handleClose}
      open={editState.isOpen}
      footer={
        <Space style={{ float: 'right' }}>
          <Button onClick={handleClose}>Cancel</Button>
          <Button
            type="primary"
            loading={businessMappingState.submitting}
            onClick={handleSave}
          >
            Save mappings
          </Button>
        </Space>
      }
    >
      {editState.record && (
        <div>
          <div style={{ marginBottom: '20px' }}>
            <Typography.Title level={5} style={{ margin: 0, marginBottom: '8px' }}>
              {editState.record.name}
            </Typography.Title>
            <div>
              {editState.record.pan && (
                <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
                  PAN: {editState.record.pan}
                </Typography.Text>
              )}
              {editState.record.gstin && (
                <>
                  {editState.record.pan && ' · '}
                  <Typography.Text type="secondary" style={{ fontSize: '12px' }}>
                    GSTIN: {editState.record.gstin}
                  </Typography.Text>
                </>
              )}
            </div>
          </div>

          <div style={{ backgroundColor: '#fafafa', padding: '16px', borderRadius: '4px' }}>
            <RuleBuilder
              mappings={editingMappings}
              onChange={(mappings) => setEditingMappings(mappings)}
            />
          </div>
        </div>
      )}
    </Drawer>
  );
};

export default React.memo(EditMappingDrawer);
