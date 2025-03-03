import { CheckboxOptionType, DropdownSelectWithCustomCheckbox } from '@cleartax/mtsg-ui';
import { useToast } from 'enterprise-shell-remote/ToastService';
import { useGetUserGstins } from 'queries/publicBusinessHierarchyController';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from 'utils/common';

import {
  businessDataToDropdownTransformer,
  getSelectedBusinessData,
  RETURN_PERIOD_FORMAT,
  RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT,
} from '@cleartax/clear-fe-util';
import { Button, MonthRangePickerV2, Text } from '@cleartax/mint';
import { DataPullRequestPullTypeEnum, PullRequestDownloadStatusEnumEnum } from 'clients/clear-pull-orchestrator-api';
import { getErrorToastConfig, getInitiatedToastConfig, getSuccessToastConfig } from 'config/notificationConfig';
import { useGetPullStatus, useTriggerDataPull } from 'queries/dataPullController';
import { XClearNodeGstinType } from 'utils/commonConstant';
import { getDownloadStatusFromPullStatus } from '../utils';
import * as BusinessSelectionStyles from './BusinessSelectionStyles.module.scss';
import { BusinessSelectionProps } from './types';
import {
  DATA_SYNC_FAILED_NOTIFICATION_MESSAGE,
  DATA_SYNC_STARTED_NOTIFICATION_MESSAGE,
  DATA_SYNC_SUCCESS_NOTIFICATION_MESSAGE,
  DEFAULT_POLLING_DURATION,
} from './utils';
import { ArrowNarrowRightSLabelIcon } from '@cleartax/ct-icons';

export const BusinessSelection: React.FC<BusinessSelectionProps> = ({
  tenant,
  product,
  onSuccess,
  defaultSelectedValues,
  onFail,
}) => {
  const { Toast } = useToast();
  const [pollingTriggerStatus, setPollingTriggerStatus] = useState<boolean>(false);
  const [businessDropDownOptions, setBusinessDropdownOptions] = useState<Record<string, CheckboxOptionType>>({});
  const [selectedGstinNodeIds, setSelectedGstinNodeIds] = useState<string[]>([]);
  const [selectedReturnPeriod, setSelectedReturnPeriod] = useState<[string, string]>(
    defaultSelectedValues?.returnPeriod ?? ['', ''],
  );

  const { data: userGstinsData } = useGetUserGstins(product, getOrgIdFromStorage(), getWorkspaceIdFromStorage());

  // Trigger success and failure handlers
  const onTriggerSuccess = () => {
    setPollingTriggerStatus(true);
  };
  const onTriggerFail = () => {
    Toast.add(getErrorToastConfig(DATA_SYNC_FAILED_NOTIFICATION_MESSAGE));
  };

  // Trigger data pull mutation
  const {
    mutate: triggerDataPull,
    data: res,
    isLoading: triggeringDataPull,
  } = useTriggerDataPull(
    product,
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    onTriggerSuccess,
    onTriggerFail,
  );

  // Show toast when data pull is initiated
  useEffect(() => {
    if (triggeringDataPull) {
      Toast.add(getInitiatedToastConfig(DATA_SYNC_STARTED_NOTIFICATION_MESSAGE));
    }
  }, [triggeringDataPull, Toast]);

  const dataPullActivityId = useMemo(() => res?.data?.requestId ?? '', [res]);

  // Refetch interval callback
  const refetchInterval = useCallback(
    () => (data: any) =>
      [PullRequestDownloadStatusEnumEnum.Downloaded, PullRequestDownloadStatusEnumEnum.Failed].includes(
        getDownloadStatusFromPullStatus(data?.data),
      )
        ? false
        : DEFAULT_POLLING_DURATION,
    [],
  );

  // Polling success and failure handlers
  const onPollingSuccess = () => {
    if (onSuccess) onSuccess(res?.data?.requestId ?? '');
    setPollingTriggerStatus(false);
    Toast.add(getSuccessToastConfig(DATA_SYNC_SUCCESS_NOTIFICATION_MESSAGE));
  };
  const onPollingFailure = () => {
    setPollingTriggerStatus(false);
    Toast.add(getErrorToastConfig(DATA_SYNC_FAILED_NOTIFICATION_MESSAGE));
  };

  // Use pull status query: Polling based on ActivityId
  useGetPullStatus(
    getOrgIdFromStorage(),
    getWorkspaceIdFromStorage(),
    tenant,
    product,
    dataPullActivityId,
    onPollingSuccess,
    onPollingFailure,
    refetchInterval(),
  );

  // Business selector effect | DropdownSelectWithCustomCheckbox needs data in specific format , Also default values are not preselcted,need to handle it also
  useEffect(() => {
    if (userGstinsData) {
      const transformedData = businessDataToDropdownTransformer(userGstinsData);

      if (defaultSelectedValues?.gstinNodeIds) {
        Object.values(transformedData).forEach((panData) => {
          Object.values(panData.gstins).forEach((gstinCheckBoxData) => {
            const gstin = gstinCheckBoxData.gstin;
            const gstinId = (panData as any)?.gstinMap?.[gstin]?.gstinNodeId;
            if ((defaultSelectedValues?.gstinNodeIds ?? []).includes(gstinId)) {
              gstinCheckBoxData.isChecked = true;
            }
          });
        });
        setSelectedGstinNodeIds(defaultSelectedValues?.gstinNodeIds);
      }
      setBusinessDropdownOptions(transformedData);
    }
  }, [userGstinsData, defaultSelectedValues?.gstinNodeIds]);

  // Handle business selection change
  const handleChange = (data: Record<string, CheckboxOptionType>) => {
    const { selectedGstinNodeIds } = getSelectedBusinessData(data as Record<string, any>);
    setSelectedGstinNodeIds(selectedGstinNodeIds);
    setBusinessDropdownOptions({ ...data });
  };

  // Handle return period selection change
  const handleReturnPeriodSelector = (startAndEndreturnPeriod: [string, string]) => {
    setSelectedReturnPeriod(startAndEndreturnPeriod);
  };

  // Handle continue button click
  const onContinueClick = () => {
    triggerDataPull({
      nodeType: XClearNodeGstinType,
      nodeIds: selectedGstinNodeIds,
      startRange: selectedReturnPeriod[0],
      endRange: selectedReturnPeriod[1],
      pullType: DataPullRequestPullTypeEnum.OptimizedPull,
    });
  };

  // Loading when API's are being fetched
  const isLoading = useMemo(
    () => pollingTriggerStatus || triggeringDataPull,
    [pollingTriggerStatus, triggeringDataPull],
  );

  // Whether Action button is enabled or disabled
  const isActionDisabled = useMemo(() => {
    return isLoading || selectedGstinNodeIds.length == 0 || selectedReturnPeriod.includes('');
  }, [isLoading, selectedGstinNodeIds, selectedReturnPeriod]);

  return (
    <div className={BusinessSelectionStyles['business-selection-section']}>
      <div className={BusinessSelectionStyles['business-selection-item']}>
        <Text size='small' className={BusinessSelectionStyles['item-label']}>
          Business Selection
        </Text>
        <DropdownSelectWithCustomCheckbox
          disableCheckbox={isLoading}
          isAdvancedPicker={true}
          allowInactiveGstinCheck={true}
          showSelectedBusinessDetail={true}
          placeHolderText={'Select Business / GSTIN'}
          multiSelect={true}
          allowSelectAll={true}
          checkboxOptions={businessDropDownOptions}
          handleChange={handleChange}
          ellipsisLength={8}
          truncateState={true}
          variant={'medium'}
          className='w-full'
        />
      </div>
      <div className={BusinessSelectionStyles['business-selection-item']}>
        <Text size='small' className={BusinessSelectionStyles['item-label']}>
          Return Period
        </Text>
        <MonthRangePickerV2
          disabled={isLoading}
          value={selectedReturnPeriod}
          format={RETURN_PERIOD_FORMAT}
          displayFormat={RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT}
          handleChange={handleReturnPeriodSelector}
        />
      </div>
      <div className={BusinessSelectionStyles['business-selection-action']}>
        <Button
          fullWidth={true}
          disabled={isActionDisabled}
          loading={isLoading}
          onClick={onContinueClick}
          iconRight={<ArrowNarrowRightSLabelIcon />}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};
