import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';
import { get } from 'lodash';
import { useQuery } from 'one-integration/hooks/useQuery';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useExpenseGLVsPRReconStore } from './store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));

import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { DocumentViewModal } from 'components/DocumentViewModal';
import { ActionProcessPayloadActionTypeEnum, ReconRequestDtoMatchTypeEnum } from '@/clients/recon-ultimatum';
import { getDocumentViewModalProps } from './documentGLview';

import {
  useItcActionsWithProvider,
  useReconResultViewStore,
  useCurrentMatchingStore,
} from 'ct-recon-framework-remote/reconFrameworkServices';
import { FEATURE_FLAGS } from '@/shared/constants/featureFlags';
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS } from '../types';
import { getViewDetailsNativeFiltes, NodeType, rhsBusinessFilterKey } from '../constants';
import { Tenant } from '@/queries/types';

interface ExpGLvsPRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
  hideTriggerReconDrawer?: boolean;
  showBreadCrumb?: boolean;
}

const ExpGLvsPRRecon: React.FC<ExpGLvsPRReconProps> = (props) => {
  const { reconType, showBreadCrumb = true } = props;

  // Store
  const { showExpenseGLVsPRTriggerReconDrawer, setShowExpenseGLVsPRTriggerReconDrawer } = useExpenseGLVsPRReconStore();

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();
  const setActiveTab = useReconResultViewStore.use.setActiveTab();

  const [openTotalDoc, setOpenTotalDoc] = useState<unknown>();
  const [documentData, setDocumentData] = useState<unknown>();
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { query } = useQuery();
  const { handleRowLevelActionClick } = useItcActionsWithProvider();
  const { currentMatchingData } = useCurrentMatchingStore();

  const handleRowLevelActions = (
    info: any,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => {
    const matchType = info?.row?.original?.matching_status;
    const parentKey = info?.row?.original?._parent;
    const isCustomAction = Object.values(CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS).includes(
      actionType as CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS,
    );
    const isDefaultLevelActions = Object.values(ActionProcessPayloadActionTypeEnum).includes(
      actionType as ActionProcessPayloadActionTypeEnum,
    );
    if (isCustomAction) {
      const routingNativeFilterData: Record<string, unknown> = {
        matching_status: {
          values: parentKey ? [parentKey] : [matchType],
          filterType: 'checkbox',
        },
        ...(parentKey
          ? {
              sub_bucket: {
                values: [matchType],
                filterType: 'checkbox',
              },
            }
          : {}),
      };
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, {
        routingNativeFilterData,
      });
      setActiveTab('document_gl_view');
    } else if (isDefaultLevelActions) {
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, {
        routingPreFilterData: getViewDetailsNativeFiltes(matchType, ''),
      });
    } else {
      handleDocCellClick(info);
    }
  };

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isPurchaseTrinoEnabled = !!isFeatureAllowed(featureFlags, FEATURE_FLAGS.GL_PURCHASE_TRINO_ENABLED);

  const isSavedViewsEnabled = useMemo(() => {
    return isFeatureAllowed(featureFlags, FEATURE_FLAGS.ENABLE_NEW_RECON_SAVED_VIEWS);
  }, [featureFlags]);

  const handleDocCellClick = useCallback((info: any) => {
    if (get(info, 'getValue')() === null) return;
    const columnId = get(info, 'column.id');
    if (
      columnId === 'document_number_GL' ||
      columnId === 'document_number_PR' ||
      columnId === 'document_number_ad_GL' ||
      columnId === 'document_number_mad_GL'
    ) {
      const rowData = get(info, 'row.original');
      setDocumentData({
        ...rowData,
        clickedColumnId: columnId,
      });
    }
    if (
      columnId === 'document_number_GL' ||
      columnId === 'document_number_ad_GL' ||
      columnId === 'document_number_mad_GL'
    )
      setTabIndex(1);
    if (columnId === 'document_number_PR') setTabIndex(0);
  }, []);

  const handleCloseTotalDoc = useCallback(() => {
    setOpenTotalDoc(null);
  }, []);

  const handleCloseDocData = useCallback(() => {
    setDocumentData(null);
  }, []);

  const documentViewModalProps = useMemo(() => {
    const props = getDocumentViewModalProps({
      typedSection: query.section as string,
      openTotalDoc,
      documentData,
      handleCloseTotalDoc,
      handleCloseDocData,
      typedReconType: reconType as any,
      currentMatchingInfo: currentMatchingData as any,
      isPurchaseTrinoEnabled,
    });
    return props;
  }, [
    currentMatchingData,
    documentData,
    handleCloseDocData,
    handleCloseTotalDoc,
    openTotalDoc,
    query.section,
    reconType,
    isPurchaseTrinoEnabled,
  ]);

  return (
    <>
      <If condition={showExpenseGLVsPRTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showExpenseGLVsPRTriggerReconDrawer}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={Tenant.GL_STREAM}
            header={`Run Expense GL vs PR Recon`}
            closeDrawer={() => setShowExpenseGLVsPRTriggerReconDrawer(false)}
            reconMode={Tenant.GL_STREAM}
            selectedBusiness={selectedBusiness}
            selectedMonthRange={selectedMonthRange}
            showTriggerReconChecklist={false}
            businessHierarchy={[NodeType.PAN, NodeType.GSTIN]}
            businessFilterKey={rhsBusinessFilterKey}
          />
        </Suspense>
      </If>
      <Suspense fallback={<FullPageLoader />}>
        <ReconResultsView
          pageHeading={'Expense GL vs PR Recon'}
          pageDescription={
            'Match taxable values in the Purchase Register with corresponding entries in Capital and P&L expense GLs to ensure accurate expense recognition.'
          }
          homePath={'/gl-stream'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowExpenseGLVsPRTriggerReconDrawer,
            showExpenseGLVsPRTriggerReconDrawer,
            false,
            handleRowLevelActions,
            isSavedViewsEnabled,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={Tenant.GL_STREAM}
          product={Tenant.GL_STREAM}
          pageId={''}
          toggleRunReconDrawer={(val: boolean) => setShowExpenseGLVsPRTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showExpenseGLVsPRTriggerReconDrawer}
          businessHierarchy={[NodeType.PAN, NodeType.GSTIN]}
          businessFilterKey={rhsBusinessFilterKey}
          showBreadcrumb={showBreadCrumb}
          showAppHeaderOptions={false}
        />
      </Suspense>
      <DocumentViewModal
        title={documentViewModalProps.title}
        subTitle={documentViewModalProps.subTitle}
        isOpen={documentViewModalProps.isOpen}
        onClose={documentViewModalProps.onClose}
        tabConfig={documentViewModalProps.tabConfig}
        tabIndex={tabIndex}
      />
    </>
  );
};

export default ExpGLvsPRRecon;
