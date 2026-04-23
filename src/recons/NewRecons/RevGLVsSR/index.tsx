import React, { lazy, Suspense, useCallback, useMemo, useState } from 'react';
import { get } from 'lodash';

// components
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';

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

// hooks
import { useQuery } from 'one-integration/hooks/useQuery';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';
import { getViewDetailsNativeFiltes, NodeType, rhsBusinessFilterKey } from '../constants';
import { Tenant } from '@/queries/types';
import { CUSTOM_ROW_LEVEL_DATA_BROWSER_ACTIONS } from '../types';
import { ActionProcessPayloadActionTypeEnum } from '@/clients/recon-ultimatum';
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { DocumentViewModal } from 'components/DocumentViewModal';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { getDocumentViewModalProps } from './documentGlView';

interface RevGLvsSRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
}

const RevGLvsSRRecon: React.FC<RevGLvsSRReconProps> = (props) => {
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
            showPreviousReconResult={true}
            stepsConfig={basicStepsConfig as unknown as any}
            product={Tenant.GL_STREAM}
            header={`Run Revenue GL vs SR Recon`}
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
          pageHeading={'Revenue GL vs Sales Register'}
          pageDescription={
            'Compare your Revenue General Ledger with the Sales Register to ensure all sales transactions are accurately recognized as revenue.'
          }
          homePath={'/gl-stream'}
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

export default RevGLvsSRRecon;
