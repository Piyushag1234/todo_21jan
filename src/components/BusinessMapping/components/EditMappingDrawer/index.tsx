import React, { useState, useEffect } from 'react';
import {
  Drawer,
  DrawerDirections,
  DrawerSizes,
  DrawerStates,
  Overlay,
  Button,
  Text,
  Banner,
  BannerStatus,
} from '@cleartax/mint';
import useBusinessMappingStore from '../../store';
import { useSaveBusinessMapping } from '../../hooks/useSaveBusinessMapping';
import { useFieldOptions } from '../../hooks/useFieldOptions';
import { TableRowData } from '../../types';
import RuleBuilder from '../RuleBuilder';
import * as styles from './EditMappingDrawer.module.scss';

const formatPanGstin = (record: TableRowData): string => {
  const parts: string[] = [];
  if (record.pan) parts.push(`PAN:${record.pan}`);
  if (record.gstin) parts.push(`GSTIN:${record.gstin}`);
  return parts.join('  ');
};

const DrawerContent: React.FC<{
  onClose: () => void;
}> = ({ onClose }) => {
  const { editState } = useBusinessMappingStore();
  const { saveMapping, validationErrors, setValidationErrors, isPending } = useSaveBusinessMapping();
  const { isLoading: fieldsLoading, error: fieldsError } = useFieldOptions();
  const [editingMappings, setEditingMappings] = useState<Record<string, any>>(editState.record?.mappings || {});

  useEffect(() => {
    setValidationErrors([]);
  }, [editState.record?.nodeId, setValidationErrors]);

  const handleClose = () => {
    setValidationErrors([]);
    onClose();
  };

  const handleSave = () => {
    if (editState.record) {
      saveMapping(editState.record, editingMappings);
    }
  };

  if (!editState.record) return null;

  return (
    <>
      <div className={styles['header-details']}>
        <span className={styles['business-name']}>{editState.record.name}</span>
        <span className={styles['pan-gstin']}>{formatPanGstin(editState.record)}</span>
      </div>
      {fieldsError && (
        <div className={styles['validation-errors']}>
          <Banner status={BannerStatus.Failure} text='Failed to load available fields. Please close and try again.' />
        </div>
      )}
      {validationErrors.length > 0 && (
        <div className={styles['validation-errors']}>
          <Banner
            status={BannerStatus.Failure}
            text={`${validationErrors.length} validation error(s): ${validationErrors
              .map((e) => e.message)
              .join(', ')}`}
          />
        </div>
      )}
      <div className={styles['rule-builder-section']}>
        <RuleBuilder
          key={editState.record.nodeId}
          nodeType={editState.record.nodeType}
          mappings={editingMappings}
          onChange={setEditingMappings}
        />
      </div>
      <div className={styles['drawer-footer']}>
        <Button hierarchy='outlined-secondary' size='md' onClick={handleClose}>
          Cancel
        </Button>
        <Button
          hierarchy='filled-primary'
          size='md'
          loading={isPending || fieldsLoading}
          disabled={fieldsLoading || !!fieldsError}
          onClick={handleSave}
        >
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
        collapsedSize={DrawerSizes.closed}
        className={styles['drawer-wide']}
      >
        <div className={styles['drawer-content-wrapper']}>
          <Drawer.Header hideSupport onClose={handleClose}>
            <Text size='large'>Edit mapping rules</Text>
          </Drawer.Header>
          <DrawerContent onClose={handleClose} />
        </div>
      </Drawer>
    </Overlay>
  );
};

export default React.memo(EditMappingDrawer);
