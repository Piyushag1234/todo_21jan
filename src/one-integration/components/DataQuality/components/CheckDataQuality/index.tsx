import React, { useCallback, useMemo } from 'react';
import get from 'lodash/get';
// components
import { CalendarDuotoneIcon } from '@cleartax/icons';
import { Button, PageLayoutHeaders, Stack, StackDirection, useOpenApiV2 } from '@cleartax/mint';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import AddPostingPeriod from './AddPostingPeriod';
// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';
// constants
import { CheckDataQualityHeaderProps } from './constants';
import { DataQualityActionName } from 'one-integration/components/DataQuality/states/actions';
import { DataQualityStepEnum } from '../DataQualityFlow/constants';
// services
import { PublicOneIntegrationCallerControllerService } from 'one-integration/services/OneIntegrationService';
import { updateCallerEnqueue } from 'one-integration/clients/api-wrapper';

// utils
import { getDateISOFormatted } from 'one-integration/utils/common';
// types
import {
  ApiResponseObject,
  OneIntegrationCallerEnqueueRequest,
  OneIntegrationCallerEnqueueRequestRequestTypeEnum,
  PublicOneIntegrationCallerControllerApi,
} from 'one-integration/clients/one-integration-api-client';
import { UpdateCallerEnqueueProps } from 'one-integration/clients/api-wrapper/types';
// styles
import * as Styles from './CheckQuality.module.scss';

const CheckDataQuality: React.FC = () => {
  const {
    dataQualityState: {
      postingPeriod: [startDate = '', endDate = ''],
    },
    dispatchDataQualityState,
    xWorkspaceId,
    xErpInstanceId,
    historyPushCb,
    onError,
  } = useDataQualityContext();

  const buttonDisabled = useMemo(() => !startDate || !endDate, [startDate, endDate]);

  const handlePostingPeriodChange = (postingPeriod: string[]) => {
    dispatchDataQualityState({
      type: DataQualityActionName.UPDATE_POSTING_PERIOD,
      postingPeriod,
    });
  };

  const onSuccessfulUpdate = useCallback(
    (res: any) => {
      const { result } = res;
      const requestId = get(result, 'requestId', '');
      dispatchDataQualityState({
        type: DataQualityActionName.UPDATE_REQUEST_ID,
        enqueueStatusRequestId: requestId,
      });
      historyPushCb({
        query: {
          step: `${DataQualityStepEnum.CONFIGURE_PARAMETER}`,
          requestId,
        },
      });
    },
    [dispatchDataQualityState, historyPushCb],
  );

  const onErrorUpdate = () => {
    onError('Failed to update posting period. Please try again.');
  };

  const { callOpenApi: updateCallerEnqueueApi } = useOpenApiV2<
    PublicOneIntegrationCallerControllerApi,
    ApiResponseObject,
    UpdateCallerEnqueueProps
  >(PublicOneIntegrationCallerControllerService, updateCallerEnqueue, onSuccessfulUpdate, onErrorUpdate);

  const onClickCheckDataQuality = () => {
    const uploadData: OneIntegrationCallerEnqueueRequest = {
      dataQualityMetadata: {
        tableTimeStateList: [
          {
            fromDateTime: getDateISOFormatted(startDate),
            toDateTime: getDateISOFormatted(endDate),
          },
        ],
      },
      requestType: OneIntegrationCallerEnqueueRequestRequestTypeEnum.Quality,
    };
    updateCallerEnqueueApi({ xErpInstanceId, xWorkspaceId, data: uploadData });
  };

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={CheckDataQualityHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <CollapsibleCard
          defaultOpen
          isCollapsible={false}
          headerConfig={{
            title: <AddPostingPeriod onChange={handlePostingPeriodChange} />,
            iconStart: <CalendarDuotoneIcon />,
          }}
        />
      </Stack>
      <Stack className={Styles['action-button-container']}>
        <Button hierarchy='filled-primary' onClick={onClickCheckDataQuality} disabled={buttonDisabled}>
          Check data quality
        </Button>
      </Stack>
    </Stack>
  );
};

export default CheckDataQuality;
