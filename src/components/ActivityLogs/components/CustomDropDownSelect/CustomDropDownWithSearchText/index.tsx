import React, { useMemo, useState, useEffect } from 'react';
import cx from 'classnames';

// components
import {
  If,
  DropdownSelect,
  TextField,
  Stack,
  StackDirection,
  Text,
  ellipsis,
  ReactTooltip as Tooltip,
} from '@cleartax/mtsg-ui';
import { MagnifyingGlassIcon, CloseIcon } from '@cleartax/icons';

// types
import {
  DropdownData,
  CustomDropDownWithSearchTextProps,
} from 'components/ActivityLogs/components/CustomDropDownSelect/types';

// styles
import * as CustomDropdownWithSearchText from 'components/ActivityLogs/components/CustomDropDownSelect/styles/CustomDropdownWithSearchText.module.scss';

const CustomDropDownWithSearchText: React.FC<CustomDropDownWithSearchTextProps> = ({
  ellipsisLength = 30,
  isDisabled = false,
  showToolTip = true,
  dropdownData,
  withSearchText = true,
  showArrowIcon = false,
  showSearchGlassIcon = true,
  showClearSelectionIcon = true,
  className,
  setSelectedDropdownOption,
  selectedDropdownOption,
  placeholderTextField = 'Search...',
  placeHolderStaticTextTextField = 'Select & search',
}) => {
  const [dropdownStateData, setDropdownStateData] = useState<DropdownData>(dropdownData);
  const [searchText, setSearchText] = useState('');
  const [dropDownState, setDropDownState] = useState<boolean>(false);

  useEffect(() => {
    setDropdownStateData(dropdownData);
  }, [dropdownData]);

  useEffect(() => {
    if (searchText) {
      const filteredOptions = dropdownData.filter((option) =>
        JSON.stringify({ value: option?.value, label: option?.label }).toLowerCase().includes(searchText.toLowerCase()),
      );
      setDropdownStateData(filteredOptions);
    }
  }, [dropdownData, searchText]);

  const onSearchTextChange = (searchedVal: string) => {
    setSearchText(searchedVal);
  };

  const onSelectDropdownOption = (action: string, label: string) => {
    setSelectedDropdownOption(action, label);
  };

  const clearSelection = () => {
    setDropDownState(false);
    setSelectedDropdownOption('', '');
  };

  const { isTooltipEnabled, displaySelectedValue } = useMemo(() => {
    return {
      isTooltipEnabled: showToolTip && !!selectedDropdownOption && selectedDropdownOption.length > ellipsisLength,
      displaySelectedValue: ellipsis(selectedDropdownOption, ellipsisLength),
    };
  }, [ellipsisLength, selectedDropdownOption, showToolTip]);

  return (
    <>
      <If condition={isDisabled}>
        <TextField
          outline
          disabled
          iconLeft={
            <If condition={showSearchGlassIcon}>
              <MagnifyingGlassIcon />
            </If>
          }
          fullWidth
          name='custom-dropdown-with-search'
          placeholder={placeholderTextField}
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
      </If>
      <If condition={!isDisabled}>
        <DropdownSelect
          className={cx({
            [CustomDropdownWithSearchText['dropdown-with-search-text']]: !className,
            [`${className}`]: !!className,
          })}
          showArrowIcon={showArrowIcon}
          showCustomContent
          openAndCloseClb={(isOpen) => {
            setDropDownState(isOpen);
          }}
          customSelectedContent={
            <>
              <If condition={!isDisabled}>
                <If condition={dropDownState && withSearchText}>
                  <TextField
                    iconLeft={
                      <If condition={showSearchGlassIcon}>
                        <MagnifyingGlassIcon />
                      </If>
                    }
                    fullWidth
                    autoFocus={true}
                    name='custom-dropdown-with-search'
                    placeholder={placeholderTextField}
                    onChange={onSearchTextChange}
                    value={searchText}
                    className={CustomDropdownWithSearchText['search-box']}
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  />
                </If>
                <If condition={!withSearchText || !dropDownState}>
                  <Stack
                    className={cx({
                      [CustomDropdownWithSearchText['drop-down-text']]: true,
                      ['justify-between']: true,
                    })}
                    direction={StackDirection.LeftToRight}
                  >
                    <Stack direction={StackDirection.LeftToRight}>
                      <If condition={showSearchGlassIcon}>
                        <MagnifyingGlassIcon />
                      </If>
                      <div data-tip data-for={`DROPDOWN_ELLIPSE_TEXT_${selectedDropdownOption}`}>
                        <Text
                          className={cx({
                            ['pl-2']: true,
                            [CustomDropdownWithSearchText['selected-text']]: !!selectedDropdownOption,
                            [CustomDropdownWithSearchText['default-text']]: !selectedDropdownOption,
                          })}
                        >
                          {displaySelectedValue || placeHolderStaticTextTextField}
                        </Text>
                      </div>
                    </Stack>
                    <If condition={isTooltipEnabled && !!selectedDropdownOption}>
                      <Tooltip
                        id={`DROPDOWN_ELLIPSE_TEXT_${selectedDropdownOption}`}
                        type='dark'
                        effect='solid'
                        place='right'
                      >
                        {selectedDropdownOption}
                      </Tooltip>
                    </If>
                    <If condition={showClearSelectionIcon && !!selectedDropdownOption}>
                      <CloseIcon onClick={clearSelection} />
                    </If>
                  </Stack>
                </If>
              </If>
            </>
          }
        >
          {({ onChange }) => (
            <If condition={!isDisabled}>
              {dropdownStateData.map(({ value, label, LeftIcon }, index) => {
                return (
                  <div
                    onMouseDown={() => {
                      onChange(value);
                      onSelectDropdownOption?.(value, label);
                    }}
                    key={`${value}_${index}`}
                    onClick={() => {
                      onSelectDropdownOption?.(value, label);
                    }}
                    className={CustomDropdownWithSearchText['dropdown-div']}
                  >
                    <Stack direction={StackDirection.LeftToRight} className={'pr-4'}>
                      <If condition={!!LeftIcon}>
                        <div>{LeftIcon}</div>
                      </If>
                      <span>{label}</span>
                    </Stack>
                  </div>
                );
              })}
            </If>
          )}
        </DropdownSelect>
      </If>
    </>
  );
};

export default React.memo(CustomDropDownWithSearchText);
