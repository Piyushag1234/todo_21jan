import React from 'react';

// components
import { DropdownSelectWithCustomCheckbox, Text, Button, MonthRangePickerV2 } from '@cleartax/mint';
import { ArrowNarrowRightSLabelIcon } from '@cleartax/ct-icons';

//hooks
import { useBusinessSelectionV2 } from '../../hooks/useBusinessSelection';

//styles
import * as BusinessSelectorV2Styles from './BusinessSelectorV2.module.scss';
import { RETURN_PERIOD_FORMAT, RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT } from '@cleartax/clear-fe-util';

export interface BusinessSelectorV2Props {
  product: string;
  pageId?: string;
  defaultSelectedValues?: {
    returnPeriod?: [string, string];
    gstinNodeIds?: string[];
    panNodeIds?: string[];
  };
  onContinue: (selectedData: {
    gstinNodeIds: string[];
    panNodeIds: string[];
    nodeType: string;
    returnPeriod: [string, string];
  }) => void;
}

export const BusinessSelectorV2: React.FC<BusinessSelectorV2Props> = ({
  product,
  pageId,
  defaultSelectedValues,
  onContinue,
}) => {
  const {
    selectedGstinNodeIds,
    selectedPanNodeIds,
    nodeType,
    businessDropDownOptions,
    selectedReturnPeriod,
    isLoading,
    handleBusinessChange,
    handleReturnPeriodChange,
    isActionDisabled,
  } = useBusinessSelectionV2({
    product,
    pageId,
    defaultSelectedValues,
  });

  const handleContinueClick = () => {
    onContinue({
      gstinNodeIds: selectedGstinNodeIds,
      panNodeIds: selectedPanNodeIds,
      nodeType,
      returnPeriod: selectedReturnPeriod,
    });
  };

  return (
    <div className={BusinessSelectorV2Styles['business-selection-section']}>
      <div className={BusinessSelectorV2Styles['business-selection-item']}>
        <Text size='small' className={BusinessSelectorV2Styles['item-label']}>
          Business Selection
        </Text>
        <DropdownSelectWithCustomCheckbox
          disableCheckbox={isLoading}
          isAdvancedPicker
          singleGstinSelect={false}
          allowInactiveGstinCheck
          showSelectedBusinessDetail
          placeHolderText={'Select Business / GSTIN'}
          multiSelect={false}
          allowSelectAll={false}
          checkboxOptions={businessDropDownOptions}
          handleChange={handleBusinessChange}
          ellipsisLength={8}
          truncateState={true}
          variant={'large'}
          className='w-full'
        />
      </div>
      <div className={BusinessSelectorV2Styles['business-selection-item']}>
        <Text size='small' className={BusinessSelectorV2Styles['item-label']}>
          Return Period
        </Text>
        <MonthRangePickerV2
          disabled={isLoading}
          value={selectedReturnPeriod}
          format={RETURN_PERIOD_FORMAT}
          displayFormat={RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT}
          handleChange={handleReturnPeriodChange}
        />
      </div>
      <div className={BusinessSelectorV2Styles['business-selection-action']}>
        <Button
          fullWidth={true}
          disabled={isLoading || isActionDisabled}
          loading={isLoading}
          onClick={handleContinueClick}
          iconRight={<ArrowNarrowRightSLabelIcon />}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};
