import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useGLvsTDPReconStore } from './store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import {
  useCurrentMatchingStore,
  useItcActionsWithProvider,
  useReconResultViewStore,
} from 'ct-recon-framework-remote/reconFrameworkServices';
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { DocumentViewModal } from 'components/DocumentViewModal';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { useFeatureFlagsState } from 'enterprise-shell-remote/FeatureFlagsService';
import { isFeatureAllowed } from 'enterprise-shell-remote/FeatureFlagUtil';
import { FEATURE_FLAGS } from 'shared/constants/featureFlags';
import { getDocumentViewModalProps } from './documentGlView';
import { get } from 'lodash';
import { useQuery } from 'one-integration/hooks/useQuery';
import { ActionProcessPayloadActionTypeEnum } from '@/clients/recon-ultimatum';
import { Tenant } from '@/queries/types';
import { getViewDetailsNativeFiltes, NodeType, rhsBusinessFilterKey } from '../constants';
import { CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS } from '../types';

interface GLVsTDPReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
}

const GlVsTDPRecon: React.FC<GLVsTDPReconProps> = (props) => {
  const { reconType } = props;
  const [documentData, setDocumentData] = useState<any>(null);
  const [openTotalDoc, setOpenTotalDoc] = useState<any>(null);
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { query } = useQuery();
  const { currentMatchingData } = useCurrentMatchingStore();
  // Store
  const { showGLvsTDPTriggerReconDrawer, setShowGLvsTDPTriggerReconDrawer } = useGLvsTDPReconStore();

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();

  const { handleRowLevelActionClick } = useItcActionsWithProvider();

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

  const {
    featureFlagsState: { featureFlags },
  } = useFeatureFlagsState();
  const isPurchaseTrinoEnabled = !!isFeatureAllowed(featureFlags, FEATURE_FLAGS.GL_PURCHASE_TRINO_ENABLED);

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
    query.section,
    openTotalDoc,
    documentData,
    handleCloseTotalDoc,
    handleCloseDocData,
    reconType,
    currentMatchingData,
    isPurchaseTrinoEnabled,
  ]);

  return (
    <>
      <If condition={showGLvsTDPTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showGLvsTDPTriggerReconDrawer}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={Tenant.GL_STREAM}
            header={`Run Expense GL vs PR Recon`}
            closeDrawer={() => setShowGLvsTDPTriggerReconDrawer(false)}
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
          pageHeading={'Expense GL vs PR Reconciliation'}
          pageDescription={
            'Reconcile your Expense GL with Purchase Register data to identify mismatches and discrepancies.'
          }
          homePath={'/gl-stream'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowGLvsTDPTriggerReconDrawer,
            showGLvsTDPTriggerReconDrawer,
            false,
            handleRowLevelActions,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={Tenant.GL_STREAM}
          product={Tenant.GL_STREAM}
          pageId={''}
          toggleRunReconDrawer={(val: boolean) => setShowGLvsTDPTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showGLvsTDPTriggerReconDrawer}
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

export default GlVsTDPRecon;
