import React from 'react';
import { RefreshBlackIcon } from '@cleartax/icons';

// components
import { renderFilters } from '@/recons/config/utils/renderFilterUtil';
import { PreSelectedFilter, ReconStatusDefinition } from '@cleartax/clear-recon-ui-core';

// Constants & config
import { GLvsPRFilterText, GlVsPrReconStatusList } from '@/recons/config/GLvsPR';
import { GLvsPRReconViewsColumns } from './constants';
import { Tenant } from '@/queries/types';

// types
import {
  ActionProcessPayloadActionTypeEnum,
  CurrentMatchingInfo,
  CurrentMatchingInfoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';

// utils
import { getCustomColumnOrchestrator } from '@/utils/getCustomColumnOrchestrator';
import { GLvsPRCustomRenderer } from './customRenderer';

export const EXP_GLVSPR_SUMMARY_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'IND_EXP_GLVSPR_SUMMARY',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'IND_EXP_GLVSPR_SUMMARY',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  downloadActionBtnText: 'Download Excel',
  exportName: 'IND_EXP_GLVSPR_SUMMARY',
  showDownloadAction: true,
};

export const EXP_GLVSPR_DOCUMENTS_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'IND_EXP_GLVSPR_DOCUMENTS',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'IND_EXP_GLVSPR_DOCUMENTS',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  downloadActionBtnText: 'Download Excel',
  exportName: 'IND_EXP_GLVSPR_DOCUMENTS',
  showDownloadAction: true,
};

// Define actions component
const RerunReconDataBrowserAction = (
  setShowDrawer: (val: boolean) => void,
  showDrawer: boolean,
  isReconAllowed: boolean,
) => {
  return {
    summary: [
      {
        heading: '',
        separator: true,
        actions: [
          {
            icon: <RefreshBlackIcon />,
            label: 'Run Recon',
            id: 'IND_EXP_GLVSPR_RUN_RECON',
            onActionClick: (id: string, toggleDropdown: () => void) => {
              setShowDrawer(!showDrawer);
              if (toggleDropdown) {
                toggleDropdown();
              }
            },
            disabled: isReconAllowed,
          },
        ],
      },
    ],
    document: [],
  };
};

// Define step configuration
export const basicStepsConfig: any[] = [
  {
    title: 'Add recon filters',
    subtitle: 'these configs will be saved for future recons. You can also edit for every new recon',
    type: 'RECON_FILTERS',
    showPreviousReconResult: false,
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
          children: 'Next: Import General Ledger',
        },
      },
    },
  },
  {
    title: 'Update Input/receivable GL',
    type: 'INGESTION',
    ingestionConfig: {
      tenant: 'GENERALLEDGER',
      importViaExcelText: 'Import via excel',
      btnText: 'Import',
      subHeading: 'Recommended for non integrated users',
      filterKeys: {
        businessKey: 'commonDocumentFilter-nodeId',
        lhsReturnPeriodKey: 'lhsDocumentFilter-returnPeriod',
        rhsReturnPeriodKey: 'rhsDocumentFilter-returnPeriod',
      },
    },
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
          children: 'Import General Ledger',
        },
      },
      secondaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'outline',
          children: 'Skip',
        },
      },
    },
  },
  {
    title: 'Update Purchase register',
    type: 'INGESTION',
    ingestionConfig: {
      tenant: 'MaxItc',
      importViaExcelText: 'Import via excel',
      btnText: 'Import',
      subHeading: '',
      filterKeys: {
        businessKey: 'commonDocumentFilter-nodeId',
        lhsReturnPeriodKey: 'lhsDocumentFilter-returnPeriod',
        rhsReturnPeriodKey: 'rhsDocumentFilter-returnPeriod',
      },
    },
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
          children: 'Import Purchase Ledger',
        },
      },
      secondaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'outline',
          children: 'Skip',
        },
      },
    },
  },
  {
    title: 'Recon Summary',
    subtitle: '',
    type: 'RECON_FILTERS',
    showPreviousReconResult: false,
    footer: {
      primaryBtn: {
        visible: true,
        buttonRenderProps: {
          variant: 'default',
          children: 'Run Recon',
        },
      },
    },
  },
];

// Define result view configurations
export const resultViewConfigs = (
  reconType: CurrentMatchingInfoMatchTypeEnum,
  setShowDrawer: (val: boolean) => void,
  showDrawer: boolean,
  isReconAllowed: boolean,
  handleRowLevelActions?: (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => void,
): any => {
  return {
    summary: {
      label: 'Summary',
      key: 'summary',
      renderSectionHeader: (props: { currentMatchingData: CurrentMatchingInfo }) => {
        return (
          <>
            <PreSelectedFilter
              currentMatchingResponse={{ payload: props.currentMatchingData }}
              filterText={GLvsPRFilterText}
              renderValue={renderFilters}
            />
            <ReconStatusDefinition reconStatusList={GlVsPrReconStatusList} />
          </>
        );
      },
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: EXP_GLVSPR_SUMMARY_DOWNLOAD_CONFIG,
        tableVariant: 'BASE',
        tableConfig: {
          tableHeight: '800px',
          customRenderers: getCustomColumnOrchestrator(
            GLvsPRCustomRenderer.summary,
            GLvsPRReconViewsColumns.summary,
            handleRowLevelActions,
          ),
          showNativeFilters: false,
          showFilters: false,
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction(setShowDrawer, showDrawer, isReconAllowed).summary,
            tableActions: {
              showPivotAction: false,
              showAggregateAction: false,
              showReorderColumnAction: false,
              showSortAction: false,
            },
          },
        },

        idempotentKey: 'SUMMARY',
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'GL_VS_PR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'GL_VS_PR_MATCHING',
          dataBrowserTenant: 'GL_STREAM',
          dataBrowserIdempotentKey: 'SUMMARY',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
    document: {
      label: 'Document View',
      key: 'document',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: EXP_GLVSPR_DOCUMENTS_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          customRenderers: getCustomColumnOrchestrator(
            GLvsPRCustomRenderer.document,
            GLvsPRReconViewsColumns.document,
            handleRowLevelActions,
          ),
          showNativeFilters: false,
          showFilters: true,
          showActionDropdown: true,
          rowSelectionConfig: {
            showSelectAll: true,
            showRowSelection: true,
            uniqueColumnKey: 'match_key',
          },
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction(setShowDrawer, showDrawer, isReconAllowed).document,
            tableActions: {
              showPivotAction: true,
              showAggregateAction: true,
              showReorderColumnAction: true,
              showSortAction: true,
            },
            downloadActionHeading: 'Table Actions',
            showTableActions: true,
          },
        },

        idempotentKey: 'DOCUMENT',
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'GL_VS_PR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'GL_VS_PR_MATCHING',
          dataBrowserTenant: 'GL_STREAM',
          dataBrowserIdempotentKey: 'DOCUMENT',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
    document_gl_view: {
      label: 'GL Document View',
      key: 'document_gl_view',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: EXP_GLVSPR_DOCUMENTS_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          showNativeFilters: false,
          showFilters: true,
          showActionDropdown: true,
          rowSelectionConfig: {
            showSelectAll: true,
            showRowSelection: true,
            uniqueColumnKey: 'match_key',
          },
          actionConfig: {
            customTableActions: RerunReconDataBrowserAction(setShowDrawer, showDrawer, isReconAllowed).document,
            tableActions: {
              showPivotAction: true,
              showAggregateAction: true,
              showReorderColumnAction: true,
              showSortAction: true,
            },
            downloadActionHeading: 'Table Actions',
            showTableActions: true,
          },
          customRenderers: getCustomColumnOrchestrator(
            GLvsPRCustomRenderer.document,
            GLvsPRReconViewsColumns.document,
            handleRowLevelActions,
          ),
        },
        idempotentKey: 'DOCUMENT_GLC',
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'GL_VS_PR_MATCHING_GLC',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'GL_VS_PR_MATCHING_GLC',
          dataBrowserTenant: Tenant.GL_STREAM,
          dataBrowserIdempotentKey: 'DOCUMENT_GLC',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
  };
};
