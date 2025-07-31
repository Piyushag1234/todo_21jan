import React from 'react';
import { RefreshBlackIcon } from '@cleartax/icons';

// components
import { PreSelectedFilter, ReconStatusDefinition } from '@cleartax/clear-recon-ui-core';

// utils
import { renderFilters } from '@/recons/config/utils/renderFilterUtil';

// constants & config
import { GLvsSRFilterText, GlVsSrReconStatusList } from '@/recons/config/GLvsSR';

// types
import {
  ActionProcessPayloadActionTypeEnum,
  CurrentMatchingInfo,
  CurrentMatchingInfoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { getCustomColumnOrchestrator } from '@/utils/getCustomColumnOrchestrator';
import { RevGLvsSRCustomRenderer, RevGLvsSRReconViewsColumns } from './customRenderer';
import { Tenant } from '@/queries/types';

export const REV_GLVS_SR_SUMMARY_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  downloadActionBtnText: 'Download Excel',
  exportName: 'DATA_BROWSER_GL_DOWNLOAD',
  showDownloadAction: true,
};

export const REV_GLVS_SR_DOCUMENTS_DOWNLOAD_CONFIG = {
  onStart: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  onFinish: {
    callbackType: 'KRAMER',
    metadata: {
      notificationType: 'DATA_BROWSER_GL_DOWNLOAD',
      product: 'GL_STREAM',
      tenant: 'IDT',
      orgId: sessionStorage.getItem('orgId'),
      workspaceId: sessionStorage.getItem('workspaceId'),
    },
  },
  downloadActionBtnText: 'Download Excel',
  exportName: 'DATA_BROWSER_GL_DOWNLOAD',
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
            id: 'IND_REV_GLVSSR_RUN_RECON',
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
    title: 'Update Sales register',
    type: 'INGESTION',
    ingestionConfig: {
      tenant: 'GSTSALES',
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
          children: 'Import Sales Ledger',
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
      useDataBrowser: true,
      renderSectionHeader: (props: { currentMatchingData: CurrentMatchingInfo }) => {
        return (
          <>
            <PreSelectedFilter
              currentMatchingResponse={{ payload: props.currentMatchingData }}
              filterText={GLvsSRFilterText}
              renderValue={renderFilters}
            />
            <ReconStatusDefinition reconStatusList={GlVsSrReconStatusList} />
          </>
        );
      },
      dataBrowserConfig: {
        downloadConfig: REV_GLVS_SR_SUMMARY_DOWNLOAD_CONFIG,
        tableVariant: 'BASE',
        tableConfig: {
          customRenderers: getCustomColumnOrchestrator(
            RevGLvsSRCustomRenderer.summary,
            RevGLvsSRReconViewsColumns.summary,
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
        product: 'GL_STREAM',
        tenant: 'GL_STREAM',
        dataType: 'REV_GL_VS_SR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'REV_GL_VS_SR_MATCHING',
          dataBrowserTenant: 'GL_STREAM',
          dataBrowserIdempotentKey: 'SUMMARY',
          product: 'GL_STREAM',
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
    document: {
      label: 'Document View',
      key: 'document',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: REV_GLVS_SR_DOCUMENTS_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          customRenderers: getCustomColumnOrchestrator(
            RevGLvsSRCustomRenderer.document,
            RevGLvsSRReconViewsColumns.document,
            handleRowLevelActions,
          ),
          showNativeFilters: true,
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
              showPivotAction: false,
              showAggregateAction: false,
              showReorderColumnAction: false,
              showSortAction: false,
            },
            downloadActionHeading: 'Table Actions',
            showTableActions: true,
          },
        },
        idempotentKey: 'DOCUMENT',
        product: 'GL_STREAM',
        tenant: 'GL_STREAM',
        dataType: 'REV_GL_VS_SR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'REV_GL_VS_SR_MATCHING',
          dataBrowserTenant: 'GL_STREAM',
          dataBrowserIdempotentKey: 'DOCUMENT',
          product: 'GL_STREAM',
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
    document_gl_view: {
      label: 'GL Document View',
      key: 'document_gl_view',
      useDataBrowser: true,
      dataBrowserConfig: {
        downloadConfig: REV_GLVS_SR_DOCUMENTS_DOWNLOAD_CONFIG,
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
            RevGLvsSRCustomRenderer.document,
            RevGLvsSRReconViewsColumns.document,
            handleRowLevelActions,
          ),
        },
        idempotentKey: 'DOCUMENT_GLC',
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'REV_GL_VS_SR_MATCHING_GLC',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'REV_GL_VS_SR_MATCHING_GLC',
          dataBrowserTenant: Tenant.GL_STREAM,
          dataBrowserIdempotentKey: 'DOCUMENT_GLC',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
  };
};
