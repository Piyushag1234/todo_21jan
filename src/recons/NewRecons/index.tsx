import { queryClient, ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import ExpGLvsPRRecon from './ExpenseVsGLRecon';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { ItcActionsProvider } from 'ct-recon-framework-remote/reconFrameworkServices';
import { getUIEnv } from '@/components/Shell/utils';
import { UI } from '@cleartax/ui-repo';
import { QueryClientProvider } from '@tanstack/react-query';

const NewRecons: React.FC = () => {
  return (
    <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
      <ItcActionsProvider>
        <QueryClientProvider client={queryClient}>
          <ExpGLvsPRRecon reconType={'IND_EXP_GL_VS_PR' as ReconRequestDtoMatchTypeEnum} showBreadCrumb={false} />
        </QueryClientProvider>
      </ItcActionsProvider>
    </UI>
  );
};

export default NewRecons;
