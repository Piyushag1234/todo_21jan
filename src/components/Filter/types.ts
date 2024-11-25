import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';

export type BinRelOp =
  | 'EQ'
  | 'NE'
  | 'GT'
  | 'GTE'
  | 'LT'
  | 'LTE'
  | 'BEGINS'
  | 'NOTBEGINS'
  | 'ENDS'
  | 'NOTENDS'
  | 'CONTAINS'
  | 'NOT_CONTAINS'
  | 'IN'
  | 'NOT_IN';

export type UnaryRelOp = 'IS_NULL' | 'NOT_NULL';

export type BooleanRelOperator = 'IS_FALSE' | 'IS_TRUE'; // For UI only

export type CombinedOp = UnaryRelOp | BinRelOp | BooleanRelOperator;

// export type LogicalOp = 'AND' | 'OR';
// export type RhsType = '$CONSTANT' | '$CONSTANT_ARRAY';

export type columnType = 'TIMESTAMP' | 'STRING' | 'INTEGER' | 'DECIMAL(10,3)' | 'DECIMAL(20,2)' | 'DATE';

export interface FilterInterface {
  exp: string;
  logicalOp: LogicalOp;
  lhs: {
    type: FieldDataTypeEnum;
    columnName: string;
    sql?: string;
  };
  comparisonOp: BinRelOp | UnaryRelOp | BooleanRelOperator;
  rhs?: {
    value: string;
  };
  config?: FilterInputConfig;
}

export interface FilterInputConfig {
  isVisible?: boolean;
  isDismissible?: boolean;
  isMatchingCase?: boolean;
}

export interface WhereClauseInterface {
  clause: string;
  filter: FilterInterface[];
}

export type ColumnSchema = {
  [key: string]: {
    displayName: string;
    columnType: FieldConfigDataTypeEnum;
    columnDataType: FieldDataTypeEnum;
  };
};

export type ColumnsListProps = {
  columnsSchema: ColumnSchema;
  onChangeLhs: (columnName: string, columnType: FieldDataTypeEnum) => void;
  selectedLhs?: FilterInterface['lhs'];
};

export type UpdateFilterArgs = {
  lhs: {
    columnName: string;
    columnType: FieldDataTypeEnum;
  };
  comparisonOp: CombinedOp;
  rhs: {
    value: string | number;
  };
};

export interface FilterContainerProps {
  preAppliedFilters?: FilterInterface[];
  open: boolean;
  onClose: () => void;
  columnSchema: ColumnSchema;
  onApply: (filters: FilterInterface[]) => void;
}

export type InputValueProps = {
  onChangeRhs: (inputValue: string) => void;
  value: string | number;
};
