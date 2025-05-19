import React from 'react';
import { Checkbox } from '@cleartax/mtsg-ui';
import cx from 'classnames';

// types
import { CustomRowCheckboxProps } from '@/components/ActivityLogs/types';

// styles
import * as CustomRowCheckboxStyles from '@/components/ActivityLogs/components/CustomRowCheckbox/CustomRowCheckbox.module.scss';

const CustomRowCheckbox: React.FC<CustomRowCheckboxProps> = ({
  indeterminate,
  className = '',
  checked,
  disabled,
  onChange,
  dataId = 'custom-row-checkbox',
}): JSX.Element => {
  return (
    <Checkbox
      dataId={dataId}
      showCheckbox={true}
      checked={checked}
      className={cx(className, CustomRowCheckboxStyles['checkbox'], {
        [CustomRowCheckboxStyles['cursor-not-allowed']]: disabled,
      })}
      uncheck={indeterminate}
      isDisabled={disabled}
      onChange={onChange}
    />
  );
};

export default CustomRowCheckbox;
