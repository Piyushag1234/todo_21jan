import React, { useState } from 'react';
import { Drawer, DrawerDirections, DrawerSizes, DrawerStates, Overlay, Button, Text, Banner, BannerStatus } from '@cleartax/mint';
import useBusinessMappingStore from '../../store';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import RuleBuilder from '../RuleBuilder';
import * as styles from './EditMappingDrawer.module.scss';

const DrawerContent: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  const { editState, submitting } = useBusinessMappingStore();
  const { saveMapping, validationErrors, setValidationErrors } = useSaveBusinessMapping();
  const [editingMappings, setEditingMappings] = useState<Record<string, any>>(
    editState.record?.mappings || {}
  );

  const handleClose = () => {
    setValidationErrors([]);
    onClose();
  };

  const handleSave = async () => {
    if (editState.record) {
      await saveMapping(editState.record, editingMappings);
    }
  };

  if (!editState.record) return null;

  return (
    <>
      <div className={styles['header-details']}>
        <span className={styles['business-name']}>{editState.record.name}</span>
        <span className={styles['pan-gstin']}>
          {editState.record.pan && `PAN: ${editState.record.pan}`}
          {editState.record.pan && editState.record.gstin && ' · '}
          {editState.record.gstin && `GSTIN: ${editState.record.gstin}`}
        </span>
      </div>
      {validationErrors.length > 0 && (
        <div className={styles['validation-errors']}>
          <Banner
            status={BannerStatus.Failure}
            text={`${validationErrors.length} validation error(s): ${validationErrors.map(e => e.message).join(', ')}`}
          />
        </div>
      )}
      <div className={styles['rule-builder-section']}>
        <RuleBuilder
          key={editState.record.nodeId}
          mappings={editingMappings}
          onChange={setEditingMappings}
        />
      </div>
      <div className={styles['drawer-footer']}>
        <Button hierarchy="outlined-secondary" size="md" onClick={handleClose}>Cancel</Button>
        <Button hierarchy="filled-primary" size="md" loading={submitting} onClick={handleSave}>
          Save mapping
        </Button>
      </div>
    </>
  );
};

const EditMappingDrawer: React.FC = () => {
  const { editState, setEditState } = useBusinessMappingStore();

  const handleClose = () => {
    setEditState({ isOpen: false, record: null });
  };

  if (!editState.isOpen) return null;

  return (
    <Overlay>
      <Drawer
        direction={DrawerDirections.rightToLeft}
        drawerState={DrawerStates.Open}
        openSize={DrawerSizes.medium}
        collapsedSize={DrawerSizes.closed}
      >
        <div className={styles['drawer-content-wrapper']}>
          <Drawer.Header hideSupport onClose={handleClose}>
            <Text size="large">Edit mapping rules</Text>
          </Drawer.Header>
          <DrawerContent onClose={handleClose} />
        </div>
      </Drawer>
    </Overlay>
  );
};

export default React.memo(EditMappingDrawer);
