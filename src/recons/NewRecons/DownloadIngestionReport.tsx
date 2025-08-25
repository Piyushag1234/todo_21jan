// types
import {
  ActionProcessPayloadActionTypeEnum,
  CurrentMatchingInfo,
  CurrentMatchingInfoMatchTypeEnum,
} from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { useGenerateRlsTokenWrapper } from '@cleartax/clear-recon-ui-core';

// constants
import { createGenerateRlsTokenWrapperInput } from '../constants';

// hooks
import { useMemo } from 'react';
import { getOrgIdFromStorage } from '@/utils/common';
import { FilterConfigDataTypeEnum } from '@/clients/data-browser-api';
import useDataViewerActions from '../data-viewer/hooks/useDataViewerActions';
import IngestionErrorReportBanner from '@/recons/data-viewer/components/IngestionErrorReportBanner';

export const DownloadIngestionReport: React.FC<{
  currentMatchingData: CurrentMatchingInfo;
  dataType: string;
  idempotentKey: string;
}> = ({ currentMatchingData, dataType, idempotentKey }) => {
  const { taskId: currentMatchingTaskId = '' } = useMemo(() => currentMatchingData || {}, [currentMatchingData]);
  const { params, axiosInstance, options } = createGenerateRlsTokenWrapperInput(
    FilterConfigDataTypeEnum.ExpGlVsPrMatching,
    currentMatchingTaskId,
    getOrgIdFromStorage(),
    AxiosInstance,
  );
  const rlsData = useGenerateRlsTokenWrapper(params, axiosInstance, options);

  const {
    actions: { onDownload },
  } = useDataViewerActions({
    rlsToken: rlsData?.data?.data?.token || '',
    tableDataType: dataType,
    idempotentKey: idempotentKey || '',
    tableConfig: {},
  });

  return <IngestionErrorReportBanner onDownload={onDownload} />;
};
