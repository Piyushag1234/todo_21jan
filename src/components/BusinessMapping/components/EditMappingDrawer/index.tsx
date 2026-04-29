import React, { useState } from 'react';
import { Drawer, Button, Space, Typography } from 'antd';
import { useBusinessMappingContext } from '../../states';
import { BusinessMappingActionNames } from '../../states/actions';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import RuleBuilder from '../RuleBuilder';
import * as styles from './EditMappingDrawer.module.scss';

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
          <div className={styles['header-section']}>
            <Typography.Title level={5} className={styles['header-title']}>
              {editState.record.name}
            </Typography.Title>
            <div className={styles['header-details']}>
              {editState.record.pan && (
                <span>
                  PAN: {editState.record.pan}
                </span>
              )}
              {editState.record.gstin && (
                <>
                  {editState.record.pan && ' · '}
                  <span>
                    GSTIN: {editState.record.gstin}
                  </span>
                </>
              )}
            </div>
          </div>

          <div className={styles['rule-builder-section']}>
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
