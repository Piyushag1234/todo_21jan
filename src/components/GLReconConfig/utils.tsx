import React from 'react';

// icons
import { PackageCheckIcon } from '@cleartax/icons';

// types
import { InitialFilter } from '@/components/GLReconConfig/types';

export const getGLReconSettingsCustomActions = (
  handleBulkUpdateAction?: any,
): {
  customTableActions: any[];
} => {
  const actionsArray = [];

  actionsArray.push({
    label: 'Bulk Update Actions',
    onActionClick: (_id: any, _toggleDropDown: any, selectedRows: any) => {
      handleBulkUpdateAction(selectedRows);
    },
    icon: <PackageCheckIcon />,
  });

  return {
    customTableActions: [
      {
        heading: 'Data Actions',
        actions: actionsArray,
        separator: true,
      },
    ],
  };
};

export const getInitialFilters = (): InitialFilter[] => {
  return [
    {
      column: 'is_deleted',
      comparisonOp: 'EQ',
      value: false,
      logicalOp: 'AND',
    },
  ];
};

export const isActivityStatusInTerminalState = (activityStatus: any) => {
  return activityStatus?.status === 'COMPLETED' || activityStatus?.status === 'FAILED';
};
