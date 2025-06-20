import React, { useMemo, useState } from 'react';
import get from 'lodash/get';

// components
import {
  Drawer,
  DrawerDirections,
  DrawerStates,
  DrawerSizes,
  Stack,
  StackDirection,
  Heading,
  Text,
  DropdownChildrenProps,
  DropdownSelect,
  Button,
  Checkbox,
  Unless,
  If,
  Tag,
} from '@cleartax/mint';

// store
import { useDataBrowserTableState } from 'clear-data-viewer-remote/ClearDataBrowserService';
import useGLReconConfigStore from '@/components/GLReconConfig/store';

// utils
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

// constants
import { GL_RECON_APPLICABLE_RECONS_MAPPER, GL_RECON_TYPE_MAPPER } from '@/components/GLReconConfig/renderer/constants';

// types
import { BulkUpdateDrawerProps } from '@/components/GLReconConfig/types';

// styles
import * as BulkUpdateDrawerStyles from '@/components/GLReconConfig/components/BulkUpdateDrawer/BulkUpdateDrawer.module.scss';

const BulkUpdateDrawer: React.FC<BulkUpdateDrawerProps> = ({
  onCloseDrawer,
  onBulkUpdate,
  aliasMap,
  isActivityStatusAvailableAndInTerminalState,
}) => {
  const [glType, setGlType] = useState<string>('');
  const [glReconApplicable, setGlReconApplicable] = useState<string[]>([]);
  const { initialFilters } = useGLReconConfigStore();
  const { tableState } = useDataBrowserTableState();
  const selectedRowIds = useMemo(
    () =>
      (tableState?.selectedRows ?? [])
        .map((row: { original?: { unique_id?: string } }) => row?.original?.unique_id)
        .filter(Boolean),
    [tableState?.selectedRows],
  );
  const filtersFromWhereClause = ClearDataBrowserUtils?.getWhereClause(
    initialFilters,
    tableState?.tableFilter ?? [],
    selectedRowIds ?? [],
    'unique_id',
    aliasMap,
  );

  const handleBulkUpdate = () => {
    const bulkUpdateData = {
      ...(glType && { gl_type: GL_RECON_TYPE_MAPPER[glType as keyof typeof GL_RECON_TYPE_MAPPER] }),
      ...(glReconApplicable.length > 0 && { applicable_recons: glReconApplicable }),
    };
    onBulkUpdate(
      {
        columnValueMap: bulkUpdateData,
      },
      get(filtersFromWhereClause, 'filter') || null,
    );
  };

  const handleGlReconApplicableChange = (option: string) => {
    setGlReconApplicable((prev) => {
      if (prev.includes(option)) {
        return prev.filter((item) => item !== option);
      } else {
        return [...prev, option];
      }
    });
  };

  return (
    <Drawer
      direction={DrawerDirections.rightToLeft}
      drawerState={DrawerStates.Open}
      openSize={DrawerSizes.medium}
      collapsedSize={DrawerSizes.closed}
      className={BulkUpdateDrawerStyles['bulk-update-modal-container']}
    >
      <Stack direction={StackDirection.TopDown}>
        <Drawer.Header onClose={onCloseDrawer} className={BulkUpdateDrawerStyles['drawer-header']}>
          <Heading text='Bulk update configuration data' size='h4' weight='thin' />
        </Drawer.Header>
        <Text size='medium' className={BulkUpdateDrawerStyles['drawer-subtext']}>
          Bulk update configuration data
        </Text>
        <div className={BulkUpdateDrawerStyles['drawer-label-container']}>
          <Text colorClass='text-gray-700' className={BulkUpdateDrawerStyles['drawer-label-text']}>
            GL type
          </Text>
          <DropdownSelect defaultValue={'Select GL type'} className={BulkUpdateDrawerStyles['drawer-dropdown']}>
            {({ onChange }: DropdownChildrenProps) => {
              return (
                <>
                  {Object.keys(GL_RECON_TYPE_MAPPER).map((option) => (
                    <Stack
                      key={option}
                      onClick={() => {
                        setGlType(option);
                        onChange(option);
                      }}
                      className={BulkUpdateDrawerStyles['drawer-dropdown-item']}
                    >
                      <Text size='small'>
                        {GL_RECON_TYPE_MAPPER[option as keyof typeof GL_RECON_TYPE_MAPPER].value}
                      </Text>
                    </Stack>
                  ))}
                </>
              );
            }}
          </DropdownSelect>
        </div>
        <div className={BulkUpdateDrawerStyles['drawer-label-container']}>
          <Text colorClass='text-gray-700' className={BulkUpdateDrawerStyles['drawer-label-text']}>
            {' '}
            GL recon applicable
          </Text>
          <DropdownSelect
            defaultValue={'Select Recon Applicable'}
            className={BulkUpdateDrawerStyles['custom-drawer-dropdown']}
            customSelectedContent={
              <div className={BulkUpdateDrawerStyles['custom-drawer-dropdown-content']}>
                <If condition={glReconApplicable.length > 0}>
                  {glReconApplicable.map((option) => (
                    <Tag
                      key={option}
                      variant='blue-aqua'
                      type='normal'
                      className={BulkUpdateDrawerStyles['drawer-tag']}
                    >
                      {option}
                    </Tag>
                  ))}
                </If>
                <Unless condition={glReconApplicable.length > 0}>
                  <Text size='small' colorClass='text-gray-700'>
                    Select options
                  </Text>
                </Unless>
              </div>
            }
            showCustomContent
          >
            {() => (
              <>
                {Object.keys(GL_RECON_APPLICABLE_RECONS_MAPPER).map((option) => (
                  <div
                    key={option}
                    onClick={() => handleGlReconApplicableChange(option)}
                    className={BulkUpdateDrawerStyles['drawer-dropdown-item']}
                  >
                    <Checkbox variant='primary' label={option} checked={glReconApplicable.includes(option)} />
                  </div>
                ))}
              </>
            )}
          </DropdownSelect>
          <Text size='small' colorClass='text-gray-700' className={BulkUpdateDrawerStyles['drawer-bottom-text']}>
            Auto-detected basis GL type selected above. You can choose to update as well
          </Text>
        </div>
        <div className={BulkUpdateDrawerStyles['bulk-update-button']}>
          <Button
            hierarchy='filled-primary'
            fullWidth
            size='md'
            loading={!isActivityStatusAvailableAndInTerminalState}
            onClick={handleBulkUpdate}
            disabled={!glType && glReconApplicable.length === 0}
          >
            Bulk Update
          </Button>
        </div>
      </Stack>
    </Drawer>
  );
};

export default BulkUpdateDrawer;
