import React, { useState } from 'react';
import { Drawer, Button, Space, Typography } from 'antd';
import useBusinessMappingStore from '../../store';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import RuleBuilder from '../RuleBuilder';
import * as styles from './EditMappingDrawer.module.scss';

const EditMappingDrawer: React.FC = () => {
  const { editState, submitting } = useBusinessMappingStore();
  const { setEditState } = useBusinessMappingStore();
  const { saveMapping } = useSaveBusinessMapping();
  const [editingMappings, setEditingMappings] = useState<Record<string, any>>({});

  const handleClose = () => {
    setEditState({
      isOpen: false,
      record: null,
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
      className={styles['edit-mapping-drawer']}
      title={
        editState.record && (
          <div className={styles['header-section']}>
            <div className={styles['header-title']}>
              Edit mapping rules
            </div>
            <div className={styles['header-details']}>
              <span>{editState.record.name}</span>
              <span>
                {editState.record.pan && `PAN: ${editState.record.pan}`}
                {editState.record.pan && editState.record.gstin && ' · '}
                {editState.record.gstin && `GSTIN: ${editState.record.gstin}`}
              </span>
            </div>
          </div>
        )
      }
      placement="right"
      width={700}
      onClose={handleClose}
      open={editState.isOpen}
      footer={[
        <Button key="cancel" onClick={handleClose}>
          Cancel
        </Button>,
        <Button
          key="save"
          type="primary"
          loading={submitting}
          onClick={handleSave}
        >
          Save mapping
        </Button>,
      ]}
    >
      {editState.record && (
        <div className={styles['rule-builder-section']}>
          <RuleBuilder
            mappings={editingMappings}
            onChange={(mappings) => setEditingMappings(mappings)}
          />
        </div>
      )}
    </Drawer>
  );
};

export default React.memo(EditMappingDrawer);
