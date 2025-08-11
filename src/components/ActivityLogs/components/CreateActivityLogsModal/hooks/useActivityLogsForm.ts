import { useState, useCallback, useMemo } from 'react';
import moment from 'moment';

// clients
import { BackFillDataRequestPreferredExtractionDateTypeEnum } from '@/clients/one-integration-api';

// constants
import {
  ActivityLogsAssetTypeOptions,
  DatePreferenceMap,
} from '@/components/ActivityLogs/components/CreateActivityLogsModal/constants';

// types
import {
  ActivityLogsFormState,
  UseActivityLogsFormResponse,
} from '@/components/ActivityLogs/components/CreateActivityLogsModal/types';

export const useActivityLogsForm = (): UseActivityLogsFormResponse => {
  const [activityLogsFormState, setActivityLogsFormState] = useState<ActivityLogsFormState>({
    datePreference: BackFillDataRequestPreferredExtractionDateTypeEnum.CreatedAt,
    fromDateTime: '',
    toDateTime: '',
    offsetValue: '1',
    offsetUnit: 'Days',
    isTransformationSelected: false,
    assetType2: undefined,
    dataOverwriteConsent: false,
  });

  const handleDateChange = useCallback((val: [string, string]) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      fromDateTime: val[0],
      toDateTime: val[1],
    }));
  }, []);

  const handleOffsetValueChange = useCallback((val: string) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      offsetValue: val,
    }));
  }, []);

  const handleOffsetUnitChange = useCallback((val: 'Days' | 'Hours' | 'Minutes') => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      offsetUnit: val,
    }));
  }, []);

  const handleDatePreferenceChange = useCallback((val: string) => {
    const newDatePreference = DatePreferenceMap[val];

    setActivityLogsFormState((prev) => ({
      ...prev,
      datePreference: newDatePreference,
      offsetUnit:
        newDatePreference === BackFillDataRequestPreferredExtractionDateTypeEnum.PostingDate ? 'Days' : prev.offsetUnit,
    }));
  }, []);

  const handleTransformationChange = useCallback((val: string) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      isTransformationSelected: val === 'Yes',
      assetType2: val === 'No' ? undefined : prev.assetType2,
    }));
  }, []);

  const handleAssetTypeChange = useCallback((val: string[]) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      assetType2: ActivityLogsAssetTypeOptions.filter((option) => val.includes(option.label)).map(
        (option) => option.value,
      ),
    }));
  }, []);

  const handleDataOverwriteConsentChange = useCallback((val: boolean) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      dataOverwriteConsent: val,
    }));
  }, []);

  const isSubmitEnabled = useMemo(() => {
    const baseConditions =
      Boolean(activityLogsFormState.fromDateTime) &&
      Boolean(activityLogsFormState.toDateTime) &&
      activityLogsFormState.fromDateTime !== activityLogsFormState.toDateTime &&
      activityLogsFormState.offsetValue.trim() !== '' &&
      Boolean(activityLogsFormState.offsetUnit);

    if (activityLogsFormState.isTransformationSelected) {
      return (
        baseConditions &&
        activityLogsFormState.dataOverwriteConsent &&
        Array.isArray(activityLogsFormState.assetType2) &&
        activityLogsFormState.assetType2.length > 0
      );
    } else {
      return baseConditions;
    }
  }, [activityLogsFormState]);

  const disableDatesForCreateActivityLogsModal: [string, string] = useMemo(() => {
    return [
      moment().subtract(1, 'year').startOf('year').month(3).date(1).format('DD-MM-YYYY'),
      moment().format('DD-MM-YYYY'),
    ];
  }, []);

  return {
    activityLogsFormState,
    handleDatePreferenceChange,
    handleDateChange,
    handleOffsetValueChange,
    handleOffsetUnitChange,
    handleTransformationChange,
    handleAssetTypeChange,
    handleDataOverwriteConsentChange,
    isSubmitEnabled,
    disableDatesForCreateActivityLogsModal,
  };
};
