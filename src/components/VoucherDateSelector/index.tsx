import React from 'react';

import { Text, Button, MonthRangePickerV2 } from '@cleartax/mint';
import { ArrowNarrowRightSLabelIcon } from '@cleartax/ct-icons';

import { useVoucherDateSelection } from '../../hooks/useVoucherDateSelection';

import * as styles from './VoucherDateSelector.module.scss';
import { RETURN_PERIOD_FORMAT, RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT } from '@cleartax/clear-fe-util';

export interface VoucherDateSelectorProps {
  defaultPostingDate?: [string, string];
  onContinue: (postingDate: [string, string]) => void;
}

export const VoucherDateSelector: React.FC<VoucherDateSelectorProps> = ({
  defaultPostingDate,
  onContinue,
}) => {
  const { selectedPostingDate, handlePostingDateChange, isActionDisabled } = useVoucherDateSelection({
    defaultPostingDate,
  });

  const handleContinueClick = () => {
    onContinue(selectedPostingDate);
  };

  return (
    <div className={styles['voucher-date-section']}>
      <div className={styles['voucher-date-item']}>
        <Text size='small' className={styles['item-label']}>
          Voucher Date
        </Text>
        <MonthRangePickerV2
          value={selectedPostingDate}
          format={RETURN_PERIOD_FORMAT}
          displayFormat={RETURN_PERIOD_SHORTHAND_DISPLAY_FORMAT}
          handleChange={handlePostingDateChange}
        />
      </div>
      <div className={styles['voucher-date-action']}>
        <Button
          fullWidth={true}
          disabled={isActionDisabled}
          onClick={handleContinueClick}
          iconRight={<ArrowNarrowRightSLabelIcon />}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};
