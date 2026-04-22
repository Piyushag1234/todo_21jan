import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useGLvsSRReconStore } from '@/recons/NewRecons/GLvsSR/store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import {
  useReconResultViewStore,
  useCurrentMatchingStore,
  useItcActionsWithProvider,
} from 'ct-recon-framework-remote/reconFrameworkServices';
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { DocumentViewModal } from 'components/DocumentViewModal';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { useQuery } from 'one-integration/hooks/useQuery';
import { get } from 'lodash';
import { getDocumentViewModalProps } from './documentGlView';
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { FEATURE_FLAGS } from 'shared/constants/featureFlags';
import { ActionProcessPayloadActionTypeEnum } from '@/clients/recon-ultimatum';
import { CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS } from '../types';
import { getViewDetailsNativeFiltes, NodeType, rhsBusinessFilterKey } from '../constants';
import { Tenant } from '@/queries/types';

interface ExpGLvsPRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
}

const GLVsSRRecon: React.FC<ExpGLvsPRReconProps> = (props) => {
  const { reconType } = props;

  // Store
  const { showGLvsSRTriggerReconDrawer, setShowGLvsSRTriggerReconDrawer } = useGLvsSRReconStore();

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();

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
    if (isCustomAction || isDefaultLevelActions) {
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, {
        routingPreFilterData: getViewDetailsNativeFiltes(matchType, parentKey),
      });
    } else {
      handleDocCellClick(info);
    }
  };

  // Store

  const handleDocCellClick = useCallback((info: any) => {
    if (get(info, 'getValue')() === null) return;
    const columnId = get(info, 'column.id');
    if (columnId === 'document_number_GL' || columnId === 'document_number_SR') {
      setDocumentData(get(info, 'row.original'));
    }
    if (columnId === 'document_number_GL') setTabIndex(1);
    if (columnId === 'document_number_SR') setTabIndex(0);
  }, []);

  const handleCloseTotalDoc = useCallback(() => {
    setOpenTotalDoc(null);
  }, []);

  const handleCloseDocData = useCallback(() => {
    setDocumentData(null);
  }, []);

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isSalesTrinoEnabled = !!isFeatureAllowed(featureFlags, FEATURE_FLAGS.GL_SALES_TRINO_ENABLED);

  const documentViewModalProps = useMemo(() => {
    const props = getDocumentViewModalProps({
      typedSection: query.section as string,
      openTotalDoc,
      documentData,
      handleCloseTotalDoc,
      handleCloseDocData,
      typedReconType: reconType as any,
      currentMatchingInfo: currentMatchingData as any,
      isSalesTrinoEnabled,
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
    isSalesTrinoEnabled,
  ]);

  return (
    <>
      <If condition={showGLvsSRTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showGLvsSRTriggerReconDrawer}
            showPreviousReconResult={true}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={Tenant.GL_STREAM}
            header={`Run Output Tax GL vs SR Recon`}
            closeDrawer={() => setShowGLvsSRTriggerReconDrawer(false)}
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
          pageHeading={'Output Tax GL vs Sales Register'}
          pageDescription={
            'Reconcile your Output Tax GL with the Sales Register to ensure accurate tax liability reporting.'
          }
          homePath={'/gl-stream'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowGLvsSRTriggerReconDrawer,
            showGLvsSRTriggerReconDrawer,
            false,
            handleRowLevelActions,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={Tenant.GL_STREAM}
          product={Tenant.GL_STREAM}
          pageId={''}
          toggleRunReconDrawer={(val: boolean) => setShowGLvsSRTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showGLvsSRTriggerReconDrawer}
          businessHierarchy={[NodeType.PAN, NodeType.GSTIN]}
          businessFilterKey={rhsBusinessFilterKey}
          showAppHeaderOptions={false}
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

export default GLVsSRRecon;
