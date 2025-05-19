import React from 'react';
import cn from 'classnames';

// components
import { If, StackDirection, Stack, Text, ReactTooltip as Tooltip } from '@cleartax/mtsg-ui';

// types
import { ActionList } from '@/components/ActivityLogs/components/CustomDropDownSelect/types';

// styles
import * as CustomDropDownSelectStyle from './CustomDropDownSelectStyle.module.scss';

const CustomDropDownRender: React.FC<ActionList> = ({ actionList, toggleDropDown, customDropdownHeading }) => {
  return (
    <div className={CustomDropDownSelectStyle['wrapper']}>
      {actionList.map((action, index) => {
        return (
          <div key={index}>
            <If condition={!!customDropdownHeading}>
              <div
                className={cn({
                  [CustomDropDownSelectStyle['heading']]: true,
                  [CustomDropDownSelectStyle['background-white']]: true,
                  [CustomDropDownSelectStyle['custom-heading-with-description']]: !!customDropdownHeading,
                })}
              >
                {customDropdownHeading}
              </div>
            </If>
            <If condition={!!action.heading}>
              <div
                className={cn({
                  [CustomDropDownSelectStyle['heading']]: true,
                  [CustomDropDownSelectStyle['custom-heading-with-description']]: !!customDropdownHeading,
                  [CustomDropDownSelectStyle['background-white']]: !!customDropdownHeading,
                  [CustomDropDownSelectStyle['custom-heading']]: !!customDropdownHeading,
                })}
              >
                {action.heading}
              </div>
            </If>
            {action.actions.map(
              ({ icon, label, id, onActionClick, disabled = false, secondaryLabel, disabledTooltip }) => {
                const textContent = (
                  <>
                    <If condition={!!icon}>
                      <span>{icon}</span>
                    </If>
                    <Stack direction={StackDirection.TopDown} className={!!icon ? 'pl-3 pr-4' : 'pr-4'}>
                      <span className={CustomDropDownSelectStyle['primary-label-text-styles']}>{label}</span>
                      <If condition={!!secondaryLabel}>
                        <Text size='xsmall' colorClass='text-gray-700'>
                          {secondaryLabel}
                        </Text>
                      </If>
                    </Stack>
                  </>
                );
                if (disabled) {
                  return (
                    <div key={id}>
                      <div data-tip data-for={label} id={id}>
                        <div className={CustomDropDownSelectStyle['disabled-dropdown-div']}>{textContent}</div>
                      </div>
                      <If condition={!!disabledTooltip}>
                        <Tooltip
                          border
                          arrowColor='black'
                          borderColor={`var(--mint-gray-400)`}
                          className={CustomDropDownSelectStyle['tooltip-custom']}
                          id={label}
                          type='dark'
                          effect='solid'
                          place='top'
                        >
                          {disabledTooltip}
                        </Tooltip>
                      </If>
                    </div>
                  );
                }
                return (
                  <div
                    key={id}
                    onClick={() => onActionClick?.(id, toggleDropDown)}
                    className={CustomDropDownSelectStyle['dropdown-div']}
                  >
                    {textContent}
                  </div>
                );
              },
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CustomDropDownRender;
