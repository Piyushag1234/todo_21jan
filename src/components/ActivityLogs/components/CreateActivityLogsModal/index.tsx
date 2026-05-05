import { DateTime } from 'luxon';
import React, { useCallback } from 'react';
import get from 'lodash/get';

// components
import MultiSelectDropdown from '@/components/ActivityLogs/components/CreateActivityLogsModal/components/MultiSelectDropdown';
import SingleSelectDropdown from '@/components/ActivityLogs/components/CreateActivityLogsModal/components/SingleSelectDropdown';
import RadioGroupVertical from '@/components/ActivityLogs/components/CreateActivityLogsModal/components/RadioGroupVertical';
import NumberInput from '@/components/ActivityLogs/components/CreateActivityLogsModal/components/NumberInput';
import { Button, DateRangePickerV2, If, Overlay, Stack, StackDirection, Text, Checkbox } from '@cleartax/mint';

// hooks
import { useActivityLogsForm } from '@/components/ActivityLogs/components/CreateActivityLogsModal/hooks/useActivityLogsForm';

// constants
import {
  ActivityLogsAssetTypeOptions,
  ReverseDatePreferenceMap,
  ReverseDatePreferenceOptions,
  OFFSET_UNITS_FOR_CREATED_AT,
  OFFSET_UNITS_FOR_POSTING_DATE,
} from '@/components/ActivityLogs/components/CreateActivityLogsModal/constants';

// utils
import { calculateOffsetInMinutes } from '@/components/ActivityLogs/components/CreateActivityLogsModal/utils';

// queries
import { useQuery } from '@/shared/hooks/useQuery';

// types
import { CreateActivityLogsModalProps } from '@/components/ActivityLogs/components/CreateActivityLogsModal/types';
import { BackFillDataRequestPreferredExtractionDateTypeEnum } from '@/clients/one-integration-api';

// styles
import * as Styles from '@/components/ActivityLogs/components/CreateActivityLogsModal/CreateActivityLogsModal.module.scss';

const NewActivityModal: React.FC<CreateActivityLogsModalProps> = ({
  ingestionTemplates,
  onClose,
  createNewActivity,
  limitEnabled = false,
}) => {
  const { query } = useQuery();
  const erpInstanceId = get(query, 'erpInstanceId', '') as string;
  const integrationId = get(query, 'integrationId', '') as string;
  const {
    activityLogsFormState,
    handleDateChange,
    handleDatePreferenceChange,
    handleOffsetValueChange,
    handleOffsetUnitChange,
    handleTransformationChange,
    handleAssetTypeChange,
    handleDataOverwriteConsentChange,
    isSubmitEnabled,
    disableDatesForCreateActivityLogsModal,
  } = useActivityLogsForm();

  const handleSubmit = useCallback(() => {
    const isoFromDateTime =
      DateTime.fromFormat(activityLogsFormState.fromDateTime, 'dd-MM-yyyy', { zone: 'utc' }).toUTC().toISO() ??
      undefined;
    const isoToDateTime =
      DateTime.fromFormat(activityLogsFormState.toDateTime, 'dd-MM-yyyy', { zone: 'utc' }).toUTC().toISO() ?? undefined;
    const offsetInMinutes = calculateOffsetInMinutes({
      offsetValue: activityLogsFormState.offsetValue,
      offsetUnit: activityLogsFormState.offsetUnit,
    });
    const params = {
      fromDateTime: isoFromDateTime,
      toDateTime: isoToDateTime,
      offsetInMinutes: offsetInMinutes,
      ingestionTemplates: activityLogsFormState.assetType2,
      preferredExtractionDateType: activityLogsFormState.datePreference,
      extractOnly: !activityLogsFormState.isTransformationSelected,
    };
    createNewActivity({ xErpInstanceId: erpInstanceId, xIntegrationId: integrationId, backFillDataRequest: params });
    onClose();
  }, [
    activityLogsFormState.assetType2,
    activityLogsFormState.datePreference,
    activityLogsFormState.fromDateTime,
    activityLogsFormState.isTransformationSelected,
    activityLogsFormState.offsetUnit,
    activityLogsFormState.offsetValue,
    activityLogsFormState.toDateTime,
    createNewActivity,
    erpInstanceId,
    integrationId,
    onClose,
  ]);
  return (
    <Overlay wrapperClass={Styles['overlay-backdrop']}>
      <div className={Styles['overlay-box']}>
        <div className={Styles['header']}>
          <Text className={Styles['heading']}>Create New Trigger</Text>
        </div>
        <div className={Styles['separator']}></div>
        <div className={Styles['options']}>
          <Text className={Styles['headers']}>Select date preference for creating new trigger</Text>
          <RadioGroupVertical
            options={ReverseDatePreferenceOptions}
            defaultValue={ReverseDatePreferenceMap[activityLogsFormState.datePreference]}
            onChange={handleDatePreferenceChange}
          />
          <div className={Styles['date-picker']}>
            <div className={Styles['date-labels']}>
              <Text className={Styles['date-label']}>From</Text>
              <Text className={`${Styles['date-label']} ${Styles['date-label-to']}`}>To (Exclusive)</Text>
            </div>
            <DateRangePickerV2
              isAdvancePicker={true}
              value={[activityLogsFormState.fromDateTime, activityLogsFormState.toDateTime]}
              defaultValue={[activityLogsFormState.fromDateTime, activityLogsFormState.toDateTime]}
              format={'DD-MM-YYYY'}
              disabled={false}
              displayFormat={'DD/MM/YYYY'}
              hideFutureDates={true}
              disableDates={disableDatesForCreateActivityLogsModal}
              handleChange={handleDateChange}
            />
            <If
              condition={
                Boolean(activityLogsFormState.fromDateTime) &&
                Boolean(activityLogsFormState.toDateTime) &&
                activityLogsFormState.fromDateTime === activityLogsFormState.toDateTime
              }
            >
              <Text className={Styles['warning-text-message']} colorClass='text-red-700' size='xsmall'>
                Warning: From and To date cannot be same. Please select a different date range.
              </Text>
            </If>
          </div>
          <div className={Styles['separator-space']}></div>
          <Text className={Styles['headers']}>Define Offset</Text>
          <If condition={!limitEnabled}>
            <Stack direction={StackDirection.LeftToRight}>
              <NumberInput value={activityLogsFormState.offsetValue} onChange={handleOffsetValueChange} />
              <SingleSelectDropdown
                options={
                  activityLogsFormState.datePreference === BackFillDataRequestPreferredExtractionDateTypeEnum.CreatedAt
                    ? OFFSET_UNITS_FOR_CREATED_AT
                    : OFFSET_UNITS_FOR_POSTING_DATE
                }
                defaultOption={activityLogsFormState.offsetUnit}
                placeholder='Select Offset'
                onChange={handleOffsetUnitChange}
              />
            </Stack>
            <Text className={Styles['info-text']}>Note: If offset is high, data extraction can be at risk.</Text>
          </If>
          <If condition={limitEnabled}>
            <Text className={Styles['table-text']}>1 Day</Text>
          </If>
          <div className={Styles['separator-space']}></div>
          <Text className={Styles['headers']}>Do you want to transform & ingest artefacts?</Text>
          <RadioGroupVertical
            options={['Yes', 'No']}
            defaultValue={activityLogsFormState.isTransformationSelected ? 'Yes' : 'No'}
            onChange={handleTransformationChange}
            className={Styles['radio-group-custom-width']}
          />
          <div className={Styles['separator-space']}></div>
          <If condition={activityLogsFormState.isTransformationSelected}>
            <div>
              <Text className={Styles['headers']}>Select Artefact types required</Text>
              <MultiSelectDropdown
                options={ActivityLogsAssetTypeOptions.filter((option) => ingestionTemplates.includes(option.value)).map(
                  (option) => option.label,
                )}
                defaultOptions={activityLogsFormState.assetType2}
                onChange={handleAssetTypeChange}
              />
            </div>
          </If>
        </div>
        <div className={Styles['separator']}></div>
        <If condition={activityLogsFormState.isTransformationSelected}>
          <Checkbox
            checked={activityLogsFormState.dataOverwriteConsent}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleDataOverwriteConsentChange(e.target.checked)}
            className={Styles['consent-checkbox']}
            label={
              <Text size='xsmall' className={Styles['consent-text']}>
                I understand importing historical data will permanently overwrite existing records and cannot be undone.
              </Text>
            }
          />
        </If>
        <div className={Styles['error-header']}>
          <Text size='xsmall' className={Styles['sub-heading']}>
            {'Warning: if data is refetched, past data will be overwritten'}
          </Text>
        </div>
        <div className={Styles['separator']}></div>
        <div className={Styles['action-buttons']}>
          <Button onClick={onClose} className={Styles['button']} hierarchy={'outlined-secondary'}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} className={Styles['button']} disabled={!isSubmitEnabled}>
            Create Activity
          </Button>
        </div>
      </div>
    </Overlay>
  );
};

export default NewActivityModal;
