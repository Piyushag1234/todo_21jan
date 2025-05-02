import { useOpenApiV2 } from '@cleartax/mtsg-ui';
import { uploadCode } from 'one-integration/clients/api-wrapper';
import { PublicCodeManagerControllerService } from 'one-integration/services/OneIntegrationAPIService';
import { useCodeEditorContext } from 'one-integration/pages/code/state';

// types
import { CodeManagerUploadParams } from 'one-integration/clients/api-wrapper/types';
import { PublicCodeManagerControllerApi } from 'one-integration/clients/one-integration-api-client';
const payload = {
  xErpInstanceId: '23',
  xWorkspaceId: '9a085827-d48a-4ed7-a05c-1f8c48c46664',
};
const useSave = () => {
  const {
    state: { root },
  } = useCodeEditorContext();
  const { callOpenApi } = useOpenApiV2<PublicCodeManagerControllerApi, string, CodeManagerUploadParams>(
    PublicCodeManagerControllerService,
    uploadCode,
    () => {
      console.log('upload successfull');
    },
  );
  const save = () => {
    callOpenApi({
      ...payload,
      file: root,
    });
  };
  return { save };
};
export default useSave;
