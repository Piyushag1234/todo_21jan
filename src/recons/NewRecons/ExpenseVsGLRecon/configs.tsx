import React from 'react';
import { ChatDotsIcon, RefreshBlackIcon } from '@cleartax/icons';
import { ActionProcessPayloadActionTypeEnum } from '@/clients/recon-ultimatum';
import { EXP_GL_VS_PR_RECON_DOWNLOAD_CONFIG } from '@/recons/config/ExpGLvsPR';

// constants & config

const RerunReconDataBrowserAction = (
  setShowDrawer: (val: boolean) => void,
  showDrawer: boolean,
  handleActionClick?: (
    id: string,
    actionType: ActionProcessPayloadActionTypeEnum,
    toggleDropDown?: () => void,
    selectedRows?: any[],
    allRowsSelected?: boolean,
    filters?: any[],
  ) => void,
  dataBrowserTableState?: any,
  checkUamPermission?: (permission: string, resource: string) => boolean,
) => {
  const { allRowsSelected, selectedRows } = dataBrowserTableState || { allRowsSelected: false, selectedRows: [] };
  const someRowsSelected = selectedRows?.length || 0;
  const enableAddRemarks =
    checkUamPermission && checkUamPermission('ITC_ACTIONS', 'RECON') && (someRowsSelected > 0 || allRowsSelected);
  return {
    summary: [
      {
        heading: '',
        separator: false,
        actions: [
          {
            icon: <RefreshBlackIcon />,
            label: 'Run Recon',
            id: 'EWB_VS_G1_RECON_RUN_RECON',
            onActionClick: (id: string, toggleDropdown: () => void) => {
              setShowDrawer(!showDrawer);
              if (toggleDropdown) {
                toggleDropdown();
              }
            },
            disabled: checkUamPermission && !checkUamPermission('TRIGGER_RECON', 'RECON'),
          },
        ],
      },
    ],
    document: [
      {
        heading: 'Row Level Actions',
        actions: [
          {
            icon: <ChatDotsIcon />,
            label: 'Add Remarks',
            id: 'EWB_VS_G1_RECON_ADD_REMARKS',
            actionType: ActionProcessPayloadActionTypeEnum.RemarkV2,
            disabled: !enableAddRemarks,
            onActionClick: (
              id: string,
              toggleDropdown: () => void,
              selectedRows?: any[],
              allRowsSelected?: boolean,
              filters?: any[],
            ) => {
              // setShowDrawer(!showDrawer);
              handleActionClick &&
                handleActionClick(
                  id,
                  ActionProcessPayloadActionTypeEnum.RemarkV2,
                  toggleDropdown,
                  selectedRows,
                  allRowsSelected,
                  filters,
                );
              if (toggleDropdown) {
                toggleDropdown();
              }
            },
          },
        ],
      },
    ],
  };
};

export const basicStepsConfig: any[] = [
  {
    title: 'Confirm Selection',
    subtitle: 'Select the return period and business',
    type: 'RECON_FILTERS',
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
          children: 'Update Data',
        },
      },
    },
  },
  {
    title: 'Download data from Govt',
    subtitle: 'Download GSTR-1 data',
    type: 'DPO',
    dpoConfig: {
      dataSource: ['GST'],
      tenant: 'DATA_SOURCE',
      filterKeys: {
        businessKey: 'commonDocumentFilter-nodeId',
        lhsReturnPeriodKey: 'lhsDocumentFilter-returnPeriod',
        rhsReturnPeriodKey: 'rhsDocumentFilter-returnPeriod',
      },
    },
    className: 'dpo-step',
  },
  {
    title: 'Run Reconciliation',
    subtitle: 'Review and confirm your selections',
    type: 'RECON_FILTERS',
    isLastStep: true,
    isDisabled: true,
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
        },
      },
    },
    className: 'run-recon-step',
  },
];

export const resultViewConfigs = (
  setShowDrawer: (val: boolean) => void,
  showDrawer: boolean,
  handleRowLevelActions: (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => void,
  handleActionClick: (
    id: string,
    actionType: ActionProcessPayloadActionTypeEnum,
    toggleDropDown?: () => void,
    selectedRows?: any[],
    allRowsSelected?: boolean,
    filters?: any[],
  ) => void,
  dataBrowserTableState?: any,
  checkUamPermission?: (permission: string, resource: string) => boolean,
): any => {
  return {
    summary: {
      label: 'Summary',
      key: 'summary',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: EXP_GL_VS_PR_RECON_DOWNLOAD_CONFIG,
        tableVariant: 'BASE',
        tableConfig: {
          showNativeFilters: false,
          showFilters: false,
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction(
              setShowDrawer,
              showDrawer,
              handleActionClick,
              dataBrowserTableState,
              checkUamPermission,
            ).summary,
            tableActions: {
              showPivotAction: false,
              showAggregateAction: false,
              showReorderColumnAction: false,
              showSortAction: false,
            },
            downloadActionHeading: 'Table Actions',
            showTableActions: true,
          },
        },
        idempotentKey: 'EXP_GL_VS_PR_RECON_SUMMARY',
        product: 'GL',
        tenant: 'GL',
        dataType: 'EXP_GL_VS_PR_RECON',
        sortable: true,
      },
      setShowTriggerReconDrawer: setShowDrawer,
      hasCustomColumns: false,
    },
    document: {
      label: 'Document View',
      key: 'document',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: EXP_GL_VS_PR_RECON_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          showNativeFilters: true,
          showFilters: true,
          showActionDropdown: true,
          rowSelectionConfig: {
            showSelectAll: true,
            showRowSelection: true,
            uniqueColumnKey: 'match_key',
          },
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction(
              setShowDrawer,
              showDrawer,
              handleActionClick,
              dataBrowserTableState,
              checkUamPermission,
            ).document,
            tableActions: {
              showPivotAction: false,
              showAggregateAction: false,
              showReorderColumnAction: false,
              showSortAction: false,
            },
            downloadActionHeading: 'Table Actions',
            showTableActions: true,
          },
        },
        idempotentKey: 'EXP_GL_VS_PR_RECON_DOCUMENT',
        product: 'GL',
        tenant: 'GL',
        dataType: 'EXP_GL_VS_PR_RECON',
        sortable: true,
      },
      setShowTriggerReconDrawer: setShowDrawer,
      hasCustomColumns: true,
    },
  };
};
