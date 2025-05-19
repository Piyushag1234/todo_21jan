import React from 'react';

// components
import { CaretDownBlackIcon, CaretUpIcon } from '@cleartax/icons';
import { TextField } from '@cleartax/mint';

// types
import { NumberInputProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from './NumberInput.module.scss';

const NumberInput = ({ value, onChange }: NumberInputProps): JSX.Element => {
  const handleIncrement = () => {
    const numericValue = parseInt(value || '1', 10);
    onChange(String(numericValue + 1));
  };

  const handleDecrement = () => {
    const numericValue = parseInt(value || '1', 10);
    onChange(String(numericValue > 1 ? numericValue - 1 : 1));
  };

  const handleChange = (e: string) => {
    if (/^\d*$/.test(e)) {
      onChange(e);
    }
  };

  return (
    <TextField
      outline
      type='number'
      value={value}
      size='sm'
      placeholder=''
      onChange={handleChange}
      autoFocus={false}
      iconRight={
        <div className={Styles['number-input-arrows']}>
          <CaretUpIcon onClick={handleIncrement} className={Styles['arrow']} />
          <CaretDownBlackIcon onClick={handleDecrement} className={Styles['arrow']} />
        </div>
      }
      className={Styles['text-field']}
    />
  );
};

export default NumberInput;
