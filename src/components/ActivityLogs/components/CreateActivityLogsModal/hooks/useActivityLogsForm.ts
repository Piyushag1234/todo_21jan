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
  });

  const handleDatePreferenceChange = useCallback((val: string) => {
    setActivityLogsFormState((prev) => ({
      ...prev,
      datePreference: DatePreferenceMap[val],
    }));
  }, []);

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

  const isSubmitEnabled = useMemo(() => {
    return (
      Boolean(activityLogsFormState.fromDateTime) &&
      Boolean(activityLogsFormState.toDateTime) &&
      activityLogsFormState.offsetValue.trim() !== '' &&
      Boolean(activityLogsFormState.offsetUnit) &&
      (!activityLogsFormState.isTransformationSelected ||
        (Array.isArray(activityLogsFormState.assetType2) && activityLogsFormState.assetType2.length > 0))
    );
  }, [activityLogsFormState]);

  const disableDatesForCreateActivityLogsModal: [string, string] = useMemo(() => {
    return [
      moment().subtract(1, 'year').startOf('year').month(3).date(1).format('DD-MM-YYYY'),
      moment().subtract(1, 'day').format('DD-MM-YYYY'),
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
    isSubmitEnabled,
    disableDatesForCreateActivityLogsModal,
  };
};
