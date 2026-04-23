import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useGLVsPRReconStore } from './store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { DocumentViewModal } from 'components/DocumentViewModal';
import { ActionProcessPayloadActionTypeEnum, ReconRequestDtoMatchTypeEnum } from '@/clients/recon-ultimatum';
import { getDocumentViewModalProps } from './documentGlView';
import { get } from 'lodash';
import { useQuery } from 'one-integration/hooks/useQuery';
import {
  useItcActionsWithProvider,
  useReconResultViewStore,
  useCurrentMatchingStore,
} from 'ct-recon-framework-remote/reconFrameworkServices';
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { FEATURE_FLAGS } from 'shared/constants/featureFlags';
import { CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS } from '../types';
import { getViewDetailsNativeFiltes } from '../constants';

interface GLvsPRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
  hideTriggerReconDrawer?: boolean;
  hideBreadCrumb?: boolean;
}

const GLvsPRRecon: React.FC<GLvsPRReconProps> = (props) => {
  const { reconType, hideBreadCrumb = false } = props;
  const [openTotalDoc, setOpenTotalDoc] = useState<unknown>();
  const [documentData, setDocumentData] = useState<unknown>();
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { query } = useQuery();
  const { handleRowLevelActionClick } = useItcActionsWithProvider();
  const { currentMatchingData } = useCurrentMatchingStore();
  // Store
  const {
    showGLVsPRTriggerReconDrawer,
    setShowGLVsPRTriggerReconDrawer,
    setEnableIngestionErrorReport,
    enableIngestionErrorReport,
  } = useGLVsPRReconStore();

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

    if (matchType === 'Ingestion Error') {
      setEnableIngestionErrorReport(true);
    }

    if (isCustomAction || isDefaultLevelActions) {
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, {
        routingPreFilterData: getViewDetailsNativeFiltes(matchType, parentKey),
      });
    } else {
      handleDocCellClick(info);
    }
  };

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isPurchaseTrinoEnabled = !!isFeatureAllowed(featureFlags, FEATURE_FLAGS.GL_PURCHASE_TRINO_ENABLED);

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();

  const handleDocCellClick = useCallback((info: any) => {
    if (get(info, 'getValue')() === null) return;
    const columnId = get(info, 'column.id');
    if (columnId === 'document_number_GL' || columnId === 'document_number_PR') {
      setDocumentData(get(info, 'row.original'));
    }
    if (columnId === 'document_number_GL') setTabIndex(1);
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
      ownerId: currentMatchingData?.ownerId,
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
      <If condition={showGLVsPRTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showGLVsPRTriggerReconDrawer}
            showPreviousReconResult={true}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={'GL_STREAM'}
            header={`Run Input Tax GL vs PR Recon`}
            closeDrawer={() => setShowGLVsPRTriggerReconDrawer(false)}
            reconMode={'GL_STREAM'}
            selectedBusiness={selectedBusiness}
            selectedMonthRange={selectedMonthRange}
            showTriggerReconChecklist={false}
            businessHierarchy={['PAN', 'GSTIN']}
            businessFilterKey='rhsDocumentFilter-gstinNodeId'
          />
        </Suspense>
      </If>
      <Suspense fallback={<FullPageLoader />}>
        <ReconResultsView
          pageHeading={'Input Tax GL vs Purchase Register hello'}
          pageDescription={
            'Compare your Input Tax GL with the Purchase Register to verify tax amounts and ensure accurate input tax credit claims.'
          }
          homePath={'/gl-stream'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowGLVsPRTriggerReconDrawer,
            showGLVsPRTriggerReconDrawer,
            false,
            handleRowLevelActions,
            enableIngestionErrorReport,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={'GL_STREAM'}
          product={'GL_STREAM'}
          pageId={''}
          toggleRunReconDrawer={(val: boolean) => setShowGLVsPRTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showGLVsPRTriggerReconDrawer}
          businessHierarchy={['PAN', 'GSTIN']}
          businessFilterKey='rhsDocumentFilter-gstinNodeId'
          showAppHeaderOptions={false}
          showBreadCrumb={!hideBreadCrumb}
          // uamConfig={{
          //   nodeIdsAcessLicenseResource: [],
          // }}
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

export default GLvsPRRecon;
