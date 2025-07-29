import React, { useState, useEffect } from 'react';

// components
import { DropdownSelect } from '@cleartax/mint';

// types
import { SingleSelectDropdownProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/components/CreateActivityLogsModal/CreateActivityLogsModal.module.scss';

const SingleSelectDropdown = ({
  options,
  defaultOption,
  placeholder,
  onChange,
}: SingleSelectDropdownProps): JSX.Element => {
  const [selectedOption, setSelectedOption] = useState(defaultOption);

  useEffect(() => {
    setSelectedOption(defaultOption);
  }, [defaultOption]);

  return (
    <DropdownSelect
      isDropdownDefaultOpen={false}
      enableDropdownToggle
      multiSelect={false}
      onValueChange={(val) => {
        setSelectedOption(val);
        onChange(val);
      }}
      defaultValue={selectedOption || placeholder}
      className={Styles['org-dropdown']}
    >
      {({ onChange: internalOnChange }) => (
        <>
          {options.map((option) => (
            <div
              key={option}
              className='px-3 py-2 cursor-pointer'
              onMouseDown={() => internalOnChange(option)}
              onMouseUp={() => {
                setSelectedOption(option);
                onChange(option);
              }}
            >
              {option}
            </div>
          ))}
        </>
      )}
    </DropdownSelect>
  );
};

export default SingleSelectDropdown;
