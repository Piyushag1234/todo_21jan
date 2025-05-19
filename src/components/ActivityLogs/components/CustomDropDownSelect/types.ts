import { DropDownPosition } from '@cleartax/mtsg-ui';
export interface Action {
  heading: string;
  actions: {
    icon?: React.ReactElement;
    label: string;
    secondaryLabel?: string;
    id: string;
    onActionClick?: (id: string, toggleDropDown?: () => void) => void;
    disabled?: boolean;
    disabledTooltip?: string;
  }[];
}

export type DropDownProps = {
  buttonText?: string;
  actionList: Action[];
  Icon?: React.ForwardRefExoticComponent<any>;
  className?: string;
  showIcon?: boolean;
  position?: DropDownPosition;
};

export interface ActionList {
  actionList: Action[];
  toggleDropDown?: () => void;
  isSelectDropDown?: boolean;
  customDropdownHeading?: string;
}

export type DropdownData = {
  label: string;
  value: string;
  LeftIcon?: any;
}[];

export type CustomDropDownWithSearchTextProps = {
  dropdownData: DropdownData;
  setSelectedDropdownOption: (value: string, label: string) => void;
  selectedDropdownOption: string;
  ellipsisLength?: number;
  showToolTip?: boolean;
  showArrowIcon?: boolean;
  placeholderTextField?: string;
  placeHolderStaticTextTextField?: string;
  showSearchGlassIcon?: boolean;
  showClearSelectionIcon?: boolean;
  className?: string;
  withSearchText?: boolean;
  isDisabled?: boolean;
};
