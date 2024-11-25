import {
  AutoFillSearch,
  CheckBoxConfig,
  DatePickerConfig,
  DateRangeConfig,
  FieldConfigDataTypeEnum,
  FieldDataTypeEnum,
  MonthRangeConfig,
  RadioButtonConfig,
  Search,
  SliderConfig,
  UITableConfigDataTypeEnum,
} from 'clients/data-browser-api';
import { Tenant } from '../tables/TableContainer/types';

export interface NativeFilterSidebarWrapperProps {
  isOpen: boolean;
  columnSchema: ColumnSchema;
  tenant: Tenant;
  dataType: UITableConfigDataTypeEnum;
  idempotentKey?: string;
  onClose: () => void;
}

export type ColumnSchema = {
  [key: string]: {
    displayName: string;
    columnType: FieldConfigDataTypeEnum;
    columnDataType: FieldDataTypeEnum;
  };
};

export enum DataBrowserFilterTypes {
  RadioButton = 'radio',
  CheckBox = 'checkBox',
  Search = 'search',
  AutoFillSearch = 'autoFillSearch',
  Slider = 'slider',
  DatePicker = 'datePicker',
  MonthRange = 'monthRange',
  DateRange = 'dateRange',
}

export type MultiColumnFilterObjectType = AutoFillSearch | Search;

export type ColumnFilterObjectType =
  | CheckBoxConfig
  | DatePickerConfig
  | DateRangeConfig
  | MonthRangeConfig
  | RadioButtonConfig
  | SliderConfig;

export type DataBrowserFilterObjectType = MultiColumnFilterObjectType | ColumnFilterObjectType;
