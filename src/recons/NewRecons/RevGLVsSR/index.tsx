import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useRevGlVsSrReconStore } from './store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import {
  useCurrentMatchingStore,
  useItcActionsWithProvider,
  useReconResultViewStore,
} from 'ct-recon-framework-remote/reconFrameworkServices';
import { CurrentMatchingInfoMatchTypeEnum, DocumentViewModal } from '@cleartax/clear-recon-ui-core';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { getDocumentViewModalProps } from './documentGlView';
import { useQuery } from 'one-integration/hooks/useQuery';
import { get } from 'lodash';
import { ActionProcessPayloadActionTypeEnum } from '@/clients/recon-ultimatum';
import { Tenant } from '@/queries/types';
import { NodeType, rhsBusinessFilterKey } from '../constants';

interface ExpGLvsPRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
}

const ExpGLvsPRRecon: React.FC<ExpGLvsPRReconProps> = (props) => {
  const { reconType } = props;
  const { query } = useQuery();
  const { currentMatchingData } = useCurrentMatchingStore();
  const [documentData, setDocumentData] = useState<any>(null);
  const [openTotalDoc, setOpenTotalDoc] = useState<any>(null);
  const [tabIndex, setTabIndex] = useState<number>(0);
  const { handleRowLevelActionClick } = useItcActionsWithProvider();

  // Store
  const { showRevGlVsSrTriggerReconDrawer, setShowRevGlVsSrTriggerReconDrawer } = useRevGlVsSrReconStore();

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();

  const handleRowLevelActions = (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => {
    if (Object.values(ActionProcessPayloadActionTypeEnum).includes(actionType as ActionProcessPayloadActionTypeEnum)) {
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, isAction, isCell);
    } else {
      handleDocCellClick(info);
    }
  };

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
      isSalesTrinoEnabled: false,
    });
    return props;
  }, [
    query.section,
    reconType,
    currentMatchingData,
    documentData,
    openTotalDoc,
    handleCloseTotalDoc,
    handleCloseDocData,
  ]);

  const handleDocCellClick = useCallback((info: any) => {
    if (get(info, 'getValue')() === null) return;
    const columnId = get(info, 'column.id');
    if (columnId === 'document_number_GL' || columnId === 'document_number_SR') {
      setDocumentData(get(info, 'row.original'));
    }
    if (columnId === 'document_number_GL') setTabIndex(1);
    if (columnId === 'document_number_SR') setTabIndex(0);
  }, []);

  return (
    <>
      <If condition={showRevGlVsSrTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showRevGlVsSrTriggerReconDrawer}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={Tenant.GL_STREAM}
            header={`Run Expense GL vs PR Recon`}
            closeDrawer={() => setShowRevGlVsSrTriggerReconDrawer(false)}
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
          homePath={'/gl-stream/reconciliation'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowRevGlVsSrTriggerReconDrawer,
            showRevGlVsSrTriggerReconDrawer,
            false,
            handleRowLevelActions,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={Tenant.GL_STREAM}
          product={Tenant.GL_STREAM}
          pageId={''}
          toggleRunReconDrawer={(val: boolean) => setShowRevGlVsSrTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showRevGlVsSrTriggerReconDrawer}
          businessHierarchy={[NodeType.PAN, NodeType.GSTIN]}
          businessFilterKey={rhsBusinessFilterKey}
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

export default ExpGLvsPRRecon;
