import React from 'react';
import { Checkbox } from '@cleartax/mint';
import cx from 'classnames';
import * as Styles from 'containers/ClearDataBrowser/styles/DataBrowserTableStyles.module.scss';

interface IndeterminateCheckboxProps {
  indeterminate?: boolean;
  checked?: boolean;
  className?: string;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const RowCheckbox: React.FC<IndeterminateCheckboxProps> = ({
  indeterminate,
  className = '',
  checked,
  disabled,
  onChange,
}) => {
  return (
    <div>
      <Checkbox
        showCheckbox={true}
        checked={checked}
        className={cx(className, Styles['checkbox'], { [Styles['cursor-not-allowed']]: disabled })}
        uncheck={indeterminate}
        isDisabled={disabled}
        onChange={onChange}
      />
    </div>
  );
};

export default RowCheckbox;
