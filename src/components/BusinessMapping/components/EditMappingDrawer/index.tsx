import React, { useState } from 'react';
import { Drawer, Button, Space, Typography, Alert } from 'antd';
import useBusinessMappingStore from '../../store';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import RuleBuilder from '../RuleBuilder';
import * as styles from './EditMappingDrawer.module.scss';

const EditMappingDrawer: React.FC = () => {
  const { editState, submitting } = useBusinessMappingStore();
  const { setEditState } = useBusinessMappingStore();
  const { saveMapping, validationErrors, setValidationErrors } = useSaveBusinessMapping();
  const [editingMappings, setEditingMappings] = useState<Record<string, any>>({});

  React.useEffect(() => {
    console.log('Validation errors:', validationErrors);
  }, [validationErrors]);

  const handleClose = () => {
    setValidationErrors([]);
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
      title="Edit mapping rules"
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
        <>
          <div className={styles['header-details']}>
            <div className={styles['business-name']}>{editState.record.name}</div>
            <div className={styles['pan-gstin']}>
              {editState.record.pan && `PAN: ${editState.record.pan}`}
              {editState.record.pan && editState.record.gstin && ' · '}
              {editState.record.gstin && `GSTIN: ${editState.record.gstin}`}
            </div>
          </div>
          {validationErrors && validationErrors.length > 0 && (
            <div style={{ marginBottom: '20px', marginTop: '16px' }}>
              <Alert
                type="error"
                showIcon
                message={`${validationErrors.length} Validation Error(s)`}
                description={
                  <ul style={{ margin: '8px 0 0 20px', paddingLeft: 0 }}>
                    {validationErrors.map((error, idx) => (
                      <li key={idx} style={{ marginBottom: '8px' }}>
                        <strong>{error.code}:</strong> {error.message}
                      </li>
                    ))}
                  </ul>
                }
              />
            </div>
          )}
          <div className={styles['rule-builder-section']}>
            <RuleBuilder
              mappings={editingMappings}
              onChange={(mappings) => setEditingMappings(mappings)}
            />
          </div>
        </>
      )}
    </Drawer>
  );
};

export default React.memo(EditMappingDrawer);
