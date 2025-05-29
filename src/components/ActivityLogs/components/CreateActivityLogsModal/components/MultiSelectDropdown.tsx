import React, { useState } from 'react';

// components
import { DropdownSelect, Checkbox } from '@cleartax/mint';

// types
import { MultiSelectDropdownProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from '@/components/ActivityLogs/components/CreateActivityLogsModal/CreateActivityLogsModal.module.scss';

const MultiSelectDropdown = ({ options, defaultOptions, onChange }: MultiSelectDropdownProps): JSX.Element => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>(defaultOptions ?? []);

  const toggleOption = (option: string) => {
    let updatedOptions: string[];
    if (selectedOptions.includes(option)) {
      updatedOptions = selectedOptions.filter((o) => o !== option);
    } else {
      updatedOptions = [...selectedOptions, option];
    }
    setSelectedOptions(updatedOptions);
    onChange(updatedOptions);
  };

  return (
    <DropdownSelect
      isDropdownDefaultOpen={false}
      enableDropdownToggle
      multiSelect={true}
      customSelectedContent={
        <span
          className={Styles['custom-selected-content-dropdown']}
          title={selectedOptions.length > 0 ? selectedOptions.join(', ') : 'Select asset types'}
        >
          <span className={Styles['custom-selected-content-dropdown-text']}>
            {selectedOptions.length > 0 ? <>{selectedOptions.join(', ')}</> : <>Select Artefact types</>}
          </span>
        </span>
      }
      className={Styles['asset-dropdown']}
    >
      {() => (
        <>
          {options.map((option) => {
            const isSelected = selectedOptions.includes(option);
            return (
              <div
                key={option}
                className={`${Styles['asset-dropdown-option']}`}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => toggleOption(option)}
              >
                <Checkbox variant='primary' label={option} checked={isSelected} />
              </div>
            );
          })}
        </>
      )}
    </DropdownSelect>
  );
};

export default MultiSelectDropdown;
