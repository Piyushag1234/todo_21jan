import React from 'react';

// components
import { Stack, StackDirection, Text, DateRangePicker } from '@cleartax/mint';

// types
import { AddPostingPeriodProps } from './types';

// styles
import * as Styles from './CheckQuality.module.scss';

const AddPostingPeriod: React.FC<AddPostingPeriodProps> = ({ onChange }) => {
  return (
    <Stack className={Styles['add-return']}>
      <Stack direction={StackDirection.TopDown}>
        <Text className={Styles['form-card-title']}>Add Posting Period</Text>
        <Text className={Styles['subtitle-text']}>for which we’ll run test</Text>
      </Stack>
      <DateRangePicker format='YYYY-MM-DD' handleChange={onChange} className={Styles['date-range-picker']} />
    </Stack>
  );
};

export default AddPostingPeriod;
