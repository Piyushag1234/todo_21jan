import React, { Suspense } from 'react';
import { FullPageLoader, If } from '@cleartax/mint';

// config & constants
import { basicStepsConfig, resultViewConfigs } from './configs';

// store
import { useExpenseVsGLReconStore } from './store';

// types

// hooks
import { ActionProcessPayloadActionTypeEnum } from 'clients/recon-ultimatum';

// Remotes
const TriggerReconDrawer = React.lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = React.lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import {
  useItcActionsWithProvider,
  useReconResultViewStore,
  useItcActionsStore,
  useCheckUamPermission,
} from 'ct-recon-framework-remote/reconFrameworkServices';

const ExpenseVsGLRecon: React.FC<any> = (props) => {
  const { reconType } = props;
  const { showExpenseVsGLTriggerReconDrawer: showDrawer, setShowExpenseVsGLTriggerReconDrawer } =
    useExpenseVsGLReconStore();
  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();
  const { handleRowLevelActionClick, handleActionClick } = useItcActionsWithProvider();
  const { dataBrowserTableState } = useItcActionsStore();
  const { checkUamPermission } = useCheckUamPermission();

  const handleRowLevelActions = (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => {
    if (Object.values(ActionProcessPayloadActionTypeEnum).includes(actionType as ActionProcessPayloadActionTypeEnum)) {
      handleRowLevelActionClick(info, actionType as ActionProcessPayloadActionTypeEnum, isAction, isCell);
    } else {
      // handle here
    }
  };

  return (
    <>
      <If condition={showDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showDrawer}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={'GST'}
            header={`Run Reconciliation`}
            closeDrawer={() => setShowExpenseVsGLTriggerReconDrawer(false)}
            reconMode={null}
            selectedBusiness={selectedBusiness}
            selectedMonthRange={selectedMonthRange}
            showTriggerReconChecklist={false}
            uamConfig={{
              nodeIdsAcessLicenseResource: ['RECON_PAN_EWB', 'RECON_GSTIN_EWB'],
            }}
            businessHierarchy={['PAN', 'GSTIN']}
            businessFilterKey='commonDocumentFilter-nodeId'
            showPreviousReconResult={true}
          />
        </Suspense>
      </If>
      <Suspense fallback={<FullPageLoader />}>
        <ReconResultsView
          pageHeading={'EWB vs GSTR-1 Reconcilliation'}
          pageDescription={
            'View and validate EWB vs GSTR-1 reconciliation results and re-run reconcilliation as per your requirement.'
          }
          homePath={'/reconciliation'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            setShowExpenseVsGLTriggerReconDrawer,
            showDrawer,
            handleRowLevelActions,
            handleActionClick,
            dataBrowserTableState,
            checkUamPermission,
          )}
          defaultView={'summary'}
          reconType={reconType as unknown as any}
          reconMode={null}
          product={'GST'}
          pageId={'EXP_GL_VS_PR_RECON'}
          toggleRunReconDrawer={(val: boolean) => setShowExpenseVsGLTriggerReconDrawer(val)}
          isRunReconDrawerOpen={showDrawer}
          uamConfig={{
            nodeIdsAcessLicenseResource: ['RECON_PAN_EWB', 'RECON_GSTIN_EWB'],
          }}
          businessHierarchy={['PAN', 'GSTIN']}
          appHeaderConfig={{
            disableRangePicker: true,
          }}
          businessFilterKey='commonDocumentFilter-nodeId'
          uamActionsMap={{
            resource: 'RECON',
            TRIGGER_RECON: 'TRIGGER_RECON',
            actions: {
              [ActionProcessPayloadActionTypeEnum.RemarkV2]: 'ITC_ACTIONS',
            },
          }}
        />
      </Suspense>
    </>
  );
};

export default ExpenseVsGLRecon;
