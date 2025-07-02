import React, { lazy, Suspense, useEffect } from 'react';
import { FullPageLoader } from '@cleartax/mint';
import { If } from '@cleartax/mtsg-ui';
import { setHeader } from 'enterprise-shell-remote/AxiosInstance';

// Constants, configs, & types
import { basicStepsConfig, resultViewConfigs } from './configs';

// Store
import { useGLVsPRReconStore } from '@/recons/NewRecons/ExpenseVsGLRecon/store';

// Remote components lazy loaded
const TriggerReconDrawer = lazy(() => import('ct-recon-framework-remote/TriggerReconDrawer'));
const ReconResultsView = lazy(() => import('ct-recon-framework-remote/ReconResultsView'));
import { useReconResultViewStore } from 'ct-recon-framework-remote/reconFrameworkServices';
import { CurrentMatchingInfoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import { Product } from '@/components/DataBrowser/types';

interface ExpGLvsPRReconProps {
  reconType: ReconRequestDtoMatchTypeEnum;
}

const ExpGLvsPRRecon: React.FC<ExpGLvsPRReconProps> = (props) => {
  const { reconType } = props;

  useEffect(() => {
    setHeader('x-cleartax-product', Product.GL_STREAM);
  }, []);

  // Store
  const { showGLVsPRTriggerReconDrawer, setShowGLVsPRTriggerReconDrawer } = useGLVsPRReconStore();

  const { selectedBusiness, selectedMonthRange } = useReconResultViewStore();

  return (
    <>
      <If condition={showGLVsPRTriggerReconDrawer}>
        <Suspense fallback={''}>
          <TriggerReconDrawer
            isOpen={showGLVsPRTriggerReconDrawer}
            reconType={reconType as unknown as any}
            stepsConfig={basicStepsConfig as unknown as any}
            product={'GL_STREAM'}
            header={`Run GL vs PR Recon`}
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
          pageHeading={'GL vs PR Reconciliation'}
          pageDescription={'Input/Receivable GL vs Purchase Register'}
          homePath={'/gl-stream/reconciliation'}
          banners={[]}
          viewConfigs={resultViewConfigs(
            reconType as unknown as CurrentMatchingInfoMatchTypeEnum,
            setShowGLVsPRTriggerReconDrawer,
            showGLVsPRTriggerReconDrawer,
            false,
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
          // uamConfig={{
          //   nodeIdsAcessLicenseResource: [],
          // }}
        />
      </Suspense>
    </>
  );
};

export default ExpGLvsPRRecon;
