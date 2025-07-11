import { ReconRequestDtoMatchTypeEnum } from '@cleartax/clear-recon-ui-core';
import ExpGLvsPRRecon from './ExpenseVsGLRecon';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { ItcActionsProvider } from 'ct-recon-framework-remote/reconFrameworkServices';
import { getUIEnv } from 'ct-recon-framework-remote/utils/env';
import { UI } from '@cleartax/ui-repo';

const NewRecons: React.FC = () => {
  return (
    <UI axiosInstance={AxiosInstance} baseUrl={process.env.ORCHESTRATOR} env={getUIEnv()}>
      <ItcActionsProvider>
        <ExpGLvsPRRecon reconType={'IND_EXP_GL_VS_PR' as ReconRequestDtoMatchTypeEnum} />
      </ItcActionsProvider>
    </UI>
  );
};

export default NewRecons;
