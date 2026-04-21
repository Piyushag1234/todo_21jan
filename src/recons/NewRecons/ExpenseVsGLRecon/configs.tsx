import React from 'react';
import { RefreshBlackIcon } from '@cleartax/icons';

// Constants & config

import {
  ActionProcessPayloadActionTypeEnum,
  CurrentMatchingInfo,
  CurrentMatchingInfoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { getCustomColumnOrchestrator } from '@/utils/getCustomColumnOrchestrator';
import { ExpGLvsPRReconViewCustomRenderers } from './customRenderer';
import { ExpGLvsPRReconViewColumnsMap } from './constants';
import { GL_STREAM_DOWNLOAD_CONFIG } from '@/components/DataBrowser/constant';
import { renderFilters } from '@/recons/config/utils/renderFilterUtil';
import { ExpGLvsPRFilterText, ExpGlVsPrReconStatusList } from '@/recons/config/ExpGLvsPR/recon-views';
import { PreSelectedFilter, ReconStatusDefinition } from '@cleartax/clear-recon-ui-core';
import { Tenant } from '@/queries/types';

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
  handleRowLevelActions: (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => void,
  isSavedViewsEnabled: boolean,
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
              filterText={ExpGLvsPRFilterText}
              renderValue={renderFilters}
            />
            <ReconStatusDefinition reconStatusList={ExpGlVsPrReconStatusList} />
          </>
        );
      },
      dataBrowserConfig: {
        downloadConfig: GL_STREAM_DOWNLOAD_CONFIG,
        tableVariant: 'BASE',
        preFilter: [],
        tableConfig: {
          customRenderers: getCustomColumnOrchestrator(
            ExpGLvsPRReconViewCustomRenderers.summary,
            ExpGLvsPRReconViewColumnsMap.summary,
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
        dataType: 'EXP_GL_VS_PR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'EXP_GL_VS_PR_MATCHING',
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
        downloadConfig: GL_STREAM_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          tableHeight: 'calc(100vh - 400px)',
          customRenderers: getCustomColumnOrchestrator(
            ExpGLvsPRReconViewCustomRenderers.document,
            ExpGLvsPRReconViewColumnsMap.document,
            handleRowLevelActions,
          ),
          showNativeFilters: false,
          showFilters: true,
          enableSavedViews: isSavedViewsEnabled,
          showActionDropdown: true,
          rowSelectionConfig: {
            showSelectAll: true,
            showRowSelection: true,
            uniqueColumnKey: 'match_key',
          },
          showAggregateTable: false,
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
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'EXP_GL_VS_PR_MATCHING',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'EXP_GL_VS_PR_MATCHING',
          dataBrowserTenant: 'GL_STREAM',
          dataBrowserIdempotentKey: 'DOCUMENT',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
    document_gl_view: {
      label: 'Document GL view',
      key: 'document_gl_view',
      useDataBrowser: true,
      dataBrowserConfig: {
        preFilter: [],
        downloadConfig: GL_STREAM_DOWNLOAD_CONFIG,
        tableVariant: 'VIRTUALIZED',
        tableConfig: {
          tableHeight: 'calc(100vh - 400px)',
          showNativeFilters: false,
          showFilters: true,
          enableSavedViews: isSavedViewsEnabled,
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
            ExpGLvsPRReconViewCustomRenderers.document,
            ExpGLvsPRReconViewColumnsMap.document,
            handleRowLevelActions,
          ),
        },
        idempotentKey: 'DOCUMENT_VIEW_EXP',
        product: Tenant.GL_STREAM,
        tenant: Tenant.GL_STREAM,
        dataType: 'EXP_GL_VS_PR_MATCHING_GLC',
        sortable: true,
        dataBrowserClientProperties: {
          dataBrowserDataType: 'EXP_GL_VS_PR_MATCHING_GLC',
          dataBrowserTenant: Tenant.GL_STREAM,
          dataBrowserIdempotentKey: 'DOCUMENT_VIEW_EXP',
          product: Tenant.GL_STREAM,
        },
      },
      setShowTriggerReconDrawer: setShowDrawer,
    },
  };
};
