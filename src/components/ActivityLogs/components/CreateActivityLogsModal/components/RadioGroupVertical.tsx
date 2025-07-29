import React, { useState } from 'react';

// components
import { Radio, Text } from '@cleartax/mint';

// types
import { RadioGroupVerticalProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/components/CreateActivityLogsModal/CreateActivityLogsModal.module.scss';

const RadioGroupVertical = ({ options, defaultValue, onChange, className }: RadioGroupVerticalProps): JSX.Element => {
  const [selectedValue, setSelectedValue] = useState(defaultValue);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
    onChange(event.target.value);
  };

  return (
    <div className={`${Styles['vertical-radio-group']} ${className}`}>
      {options.map((opt) => (
        <Radio
          key={opt}
          label={<Text className={Styles['radio-options']}>{opt}</Text>}
          value={opt}
          checked={selectedValue === opt}
          onChange={handleChange}
        />
      ))}
    </div>
  );
};

export default RadioGroupVertical;
