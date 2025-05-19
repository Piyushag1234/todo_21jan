import React from 'react';
import cx from 'classnames';

// components
import { DropdownSelect, DropDownPosition, If } from '@cleartax/mtsg-ui';
import { ReconciliationFocusedIcon } from '@cleartax/icons';
import CustomDropDownRender from '@/components/ActivityLogs/components/CustomDropDownSelect';

// styles
import * as CustomDropDownSelectStyle from '@/components/ActivityLogs/components/CustomDropDownSelect/CustomDropDownSelectStyle.module.scss';

// types
import { DropDownProps } from '@/components/ActivityLogs/components/CustomDropDownSelect/types';

export const DropDown: React.FC<DropDownProps> = ({
  buttonText = 'Select',
  actionList,
  Icon = ReconciliationFocusedIcon,
  className,
  showIcon = true,
  position = DropDownPosition.LeftBottom,
}) => {
  return (
    <DropdownSelect
      showCustomContent
      customSelectedContent={
        <div className='flex items-center font-semibold '>
          <If condition={!!Icon && showIcon}>
            <Icon height='1rem' width='1rem' fill='var(--mint-black-700)' />
          </If>
          <span className='pl-2'>{buttonText}</span>
        </div>
      }
      position={position}
      className={cx({
        [CustomDropDownSelectStyle['dropdown']]: !className,
        [`${className}`]: !!className,
      })}
    >
      {({ toggleDropDown }) => <CustomDropDownRender actionList={actionList} toggleDropDown={toggleDropDown} />}
    </DropdownSelect>
  );
};
