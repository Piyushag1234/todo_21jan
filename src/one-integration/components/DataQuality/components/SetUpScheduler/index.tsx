import React, { useCallback, useEffect, useMemo, useState } from 'react';
import cn from 'classnames';
import moment from 'moment';
import get from 'lodash/get';
// components
import { ActivityIcon, CloudArrowUpIcon } from '@cleartax/icons';
import {
  DatePicker,
  FormGroup,
  Label,
  PageLayoutHeaders,
  RadioItem,
  Stack,
  StackDirection,
  getLatestFinancialYear,
  useOpenApiV2,
  ReactTooltip,
  If,
  Unless,
  Skeleton,
} from '@cleartax/mint';
import { Button } from '@cleartax/mtsg-ui';
import CollapsibleCard from 'one-integration/components/commons/CollapsibleCard';
import FormLabel from './components/FormLabel';
import ConfirmationModal from './components/ConfirmationModal';
// services
import { PublicSchedulerControllerService } from 'one-integration/services/OneIntegrationService';
import { getOffsetList, getSuggestedOffset, updateSchedulerDetails } from 'one-integration/clients/api-wrapper';
// states
import { useDataQualityContext } from 'one-integration/components/DataQuality/states';
// constants
import { START_DATE_FORMAT, SetUpSchedulerHeaderProps } from './constants';
import { DataQualityStepEnum } from '../DataQualityFlow/constants';
import { DataQualityActionName } from 'one-integration/components/DataQuality/states/actions';
//types
import {
  ApiResponseObject,
  PublicSchedulerControllerApi,
  SchedulerRequest,
} from 'one-integration/clients/one-integration-api-client';
import { GetOffsetListProps, UpdateSchedulerProps } from 'one-integration/clients/api-wrapper/types';
import { OffsetDropDownOptions } from 'one-integration/components/DataQuality/states/types';
// styles
import * as Styles from './SetUpScheduler.module.scss';

const SetUpScheduler: React.FC = () => {
  const {
    dataQualityState: { offsetList = [] },
    dispatchDataQualityState,
    xErpInstanceId,
    xWorkspaceId,
    onError,
    onSuccess,
    historyPushCb,
  } = useDataQualityContext();

  const [selectedOffset, setSelectedOffset] = useState({});
  const [suggestedOffset, setSuggestedOffset] = useState({});
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [startsOnDate, setStartsOnDate] = useState<Date>(new Date());

  const selectedVolume = get(suggestedOffset, 'volumeOfData', '');

  const recommendRegularOffsetInMinutes = get(suggestedOffset, 'recommendRegularOffsetInMinutes', 0);

  const footerText = useMemo(() => {
    const frequency = get(selectedOffset, 'title', '');
    return `Clear will fetch data from SAP every ${frequency}`;
  }, [selectedOffset]);

  const onSuccessfulGetOffsetList = useCallback(
    (response: ApiResponseObject) => {
      dispatchDataQualityState({
        type: DataQualityActionName.UPDATE_OFFSET_LIST,
        offsetList: get(response, 'result', []) as OffsetDropDownOptions[],
      });
    },
    [dispatchDataQualityState],
  );

  const onFailureGetOffsetList = useCallback(() => {
    onError('Failed to fetch offset list');
  }, [onError]);

  const { callOpenApi: getOffsetListApi, loading: isOffsetListLoading } = useOpenApiV2<
    PublicSchedulerControllerApi,
    ApiResponseObject,
    GetOffsetListProps
  >(PublicSchedulerControllerService, getOffsetList, onSuccessfulGetOffsetList, onFailureGetOffsetList);

  const onSuccessfulGetSuggestedOffset = (response: ApiResponseObject) => {
    const recommendedOffset = get(response, 'result', {});
    setSuggestedOffset(recommendedOffset);
  };

  const onFailureGetSuggestedOffset = useCallback(() => {
    onError('Failed to fetch suggested offset');
  }, [onError]);

  const { callOpenApi: getSuggestedOffsetApi, loading: isSuggestedOffsetLoading } = useOpenApiV2<
    PublicSchedulerControllerApi,
    ApiResponseObject,
    GetOffsetListProps
  >(PublicSchedulerControllerService, getSuggestedOffset, onSuccessfulGetSuggestedOffset, onFailureGetSuggestedOffset);

  const onSuccessfulUpdateSchedulerDetails = useCallback(() => {
    historyPushCb({
      query: {
        step: `${DataQualityStepEnum.ACTIVATE_CONNECTION}`,
      },
    });
    onSuccess('Scheduler details updated successfully');
  }, [historyPushCb, onSuccess]);

  const onFailureUpdateSchedulerDetails = useCallback(() => {
    onError('Failed to update scheduler details');
  }, [onError]);

  const { callOpenApi: updateSchedulerDetailsApi, loading: isSchedulerUpdateInprogress } = useOpenApiV2<
    PublicSchedulerControllerApi,
    ApiResponseObject,
    UpdateSchedulerProps
  >(
    PublicSchedulerControllerService,
    updateSchedulerDetails,
    onSuccessfulUpdateSchedulerDetails,
    onFailureUpdateSchedulerDetails,
  );

  const onClickFinalise = () => {
    setIsConfirmModalOpen(true);
  };

  const handleConfirmModalClose = () => {
    setIsConfirmModalOpen(false);
  };

  const onConfirmUpdate = useCallback(() => {
    const uploadData: SchedulerRequest = {
      historicalDataFetchInfo: {
        startDateTime: startsOnDate.toISOString(),
        offsetInMinutes: get(suggestedOffset, 'historicalOffsetInMinutes', 0),
      },
      regularDataFetchInfo: {
        offsetInMinutes: get(selectedOffset, 'offsetInMinutes', 0),
      },
    };
    handleConfirmModalClose();
    updateSchedulerDetailsApi({ xErpInstanceId, xWorkspaceId, data: uploadData });
  }, [selectedOffset, startsOnDate, suggestedOffset, updateSchedulerDetailsApi, xErpInstanceId, xWorkspaceId]);

  const handleChangeOffset = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    const selectedOffset = offsetList.find((offset) => offset.title === value);
    if (selectedOffset) {
      setSelectedOffset(selectedOffset);
    }
  };

  const checkValidStartDate = (selectedDate: moment.Moment, currentDate: moment.Moment) => {
    return moment(selectedDate).isSameOrBefore(moment(currentDate));
  };

  const onChangeStartsOnDate = (date: Date) => {
    setStartsOnDate(date);
  };

  const buttonDisabled = useMemo(
    () => isSchedulerUpdateInprogress || !startsOnDate || !get(selectedOffset, 'title', ''),
    [isSchedulerUpdateInprogress, startsOnDate, selectedOffset],
  );

  useEffect(() => {
    const latestFinancialYear = getLatestFinancialYear();
    setStartsOnDate(new Date(`${latestFinancialYear}-04-01`));
  }, []);

  useEffect(() => {
    const recommendedOffset = offsetList.find((offset) => offset.offsetInMinutes === recommendRegularOffsetInMinutes);
    if (recommendedOffset?.title) {
      setSelectedOffset(recommendedOffset);
    }
  }, [offsetList, recommendRegularOffsetInMinutes]);

  useEffect(() => {
    getOffsetListApi({ xWorkspaceId, xErpInstanceId });
    getSuggestedOffsetApi({ xWorkspaceId, xErpInstanceId });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const LastFieldStyle = cn(Styles['form-fields'], Styles['no-border']);
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['form-container']}>
      <PageLayoutHeaders headerProps={SetUpSchedulerHeaderProps} />
      <Stack direction={StackDirection.TopDown} className={Styles['form-box']}>
        <CollapsibleCard
          defaultOpen
          isCollapsible={false}
          headerConfig={{
            title: 'Configure Fetch Frequency for Historical Data',
            subtitle: 'Set the pace for fetching data before integration, before catch up',
            iconStart: <CloudArrowUpIcon />,
          }}
        >
          <Stack direction={StackDirection.TopDown} className={Styles['field-container']}>
            <Stack className={Styles['form-fields']}>
              <Stack direction={StackDirection.TopDown} className={Styles['label']}>
                <FormLabel title='Starts on' subTitle='for doing onetime cutover' isRequiredType />
              </Stack>
              <div className={Styles['field']}>
                <div className={Styles['date-picker']}>
                  <DatePicker
                    defaultDate={startsOnDate}
                    dateFormat={START_DATE_FORMAT}
                    isValidDate={checkValidStartDate}
                    onChange={onChangeStartsOnDate}
                  />
                </div>
              </div>
            </Stack>
            <Stack className={Styles['form-fields']}>
              <Stack direction={StackDirection.TopDown} className={Styles['label']}>
                <FormLabel
                  title='Volume/Month'
                  subTitle='The approximate no of documents we identified from your system'
                />
              </Stack>
              <If condition={isSuggestedOffsetLoading}>
                <Skeleton loading height={40} className={Styles['field']} />
              </If>
              <Unless condition={isSuggestedOffsetLoading}>
                <Label size='md' text={selectedVolume} className={Styles['field']} />
              </Unless>
            </Stack>
            <Stack className={LastFieldStyle}>
              <Stack direction={StackDirection.TopDown} className={Styles['label']}>
                <FormLabel title='Fetch frequency' subTitle='calculated automatically basis the volume you enter' />
              </Stack>
              <If condition={isSuggestedOffsetLoading}>
                <Skeleton loading height={40} className={Styles['field']} />
              </If>
              <Unless condition={isSuggestedOffsetLoading}>
                <Label size='md' text={get(suggestedOffset, 'historicalTitle', '')} className={Styles['field']} />
              </Unless>
            </Stack>
          </Stack>
        </CollapsibleCard>
        <CollapsibleCard
          defaultOpen
          isCollapsible={false}
          headerConfig={{
            title: 'Fetch Frequency for Current Data',
            subtitle: 'Configure Post-Integration Data Fetch Frequency',
            iconStart: <CloudArrowUpIcon />,
          }}
        >
          <Stack direction={StackDirection.TopDown} className={Styles['field-container']}>
            <Stack className={LastFieldStyle}>
              <Stack direction={StackDirection.TopDown} className={Styles['label']}>
                <FormLabel
                  title='Select frequency'
                  subTitle='The suggested frequency has already been selected based on volume of your data'
                />
              </Stack>
              <If condition={isOffsetListLoading}>
                <Skeleton loading height={40} className={Styles['field']} />
              </If>
              <Unless condition={isOffsetListLoading}>
                <div className={Styles['field-radio']}>
                  <FormGroup
                    name='offsetSelection'
                    label=''
                    value={get(selectedOffset, 'title', '')}
                    onChange={handleChangeOffset}
                  >
                    {offsetList.map((option, index) => {
                      const isDisabled =
                        recommendRegularOffsetInMinutes &&
                        get(option, 'offsetInMinutes', 0) > recommendRegularOffsetInMinutes;
                      return (
                        <div
                          data-tip
                          data-for={`disabled_offset_${index}`}
                          key={`${option.title}_${index}`}
                          className={cn({
                            [Styles['radio-selection']]: true,
                            [Styles['radio-disabled']]: isDisabled,
                          })}
                        >
                          <RadioItem
                            checked={get(selectedOffset, 'title', '') === get(option, 'title', '')}
                            value={get(option, 'title', '')}
                            label={get(option, 'title', '')}
                            disabled={isDisabled === 0}
                          />
                          <If condition={isDisabled === 0}>
                            <ReactTooltip
                              effect='float'
                              place='bottom'
                              backgroundColor='#FFFFFF'
                              borderColor='#E6E6E6'
                              border
                              multiline
                              id={`disabled_offset_${index}`}
                            >
                              <Label size='sm' text='Disabled due to high volume of data' />
                            </ReactTooltip>
                          </If>
                        </div>
                      );
                    })}
                  </FormGroup>
                </div>
              </Unless>
            </Stack>
          </Stack>
          <Stack className={Styles['card-footer']}>
            <ActivityIcon />
            <Label size='sm' text={footerText} />
          </Stack>
        </CollapsibleCard>
      </Stack>
      <Stack className={Styles['footer-button-container']}>
        <Button
          onClick={onClickFinalise}
          disabled={buttonDisabled}
          loading={isSchedulerUpdateInprogress}
          className={Styles['action-button']}
          text='Finalise Integration'
        />
      </Stack>
      <If condition={isConfirmModalOpen}>
        <ConfirmationModal open={isConfirmModalOpen} onClose={handleConfirmModalClose} onConfirm={onConfirmUpdate} />
      </If>
    </Stack>
  );
};

export default SetUpScheduler;
