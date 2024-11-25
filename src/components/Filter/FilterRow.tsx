import React, { useMemo } from 'react';
import ColumnsList from './ColumnsList';
import { OperatorListMemo } from './OperatorsList';

import { If, Text, TextField } from '@cleartax/mint';
import * as Styles from './FilterComponent.module.scss';
import { ColumnSchema, CombinedOp, FilterInterface, UnaryRelOp } from './types';

import { EinvDeleteIcon } from '@cleartax/icons';
import { opIsBoolean, unaryOps } from './filterExp';
import { DatePicker } from 'antd';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';

import MatchCase from 'components/MatchCase/MatchCase';
import { DateFormats } from 'containers/ClearDataBrowser/constants/dateFormats';
import dayjs from 'dayjs';
import { DATA_BROWSER_MATCH_CASE_BY_DEFAULT, useIsFeatureFlagEnabled } from 'utils/featureFlags';
import { getConfigForOperators } from './filter';
const FilterRow: React.FC<{
  updateOpArgs: (args: FilterInterface, idx: number) => void;
  selectedOpArgs: FilterInterface;
  idx: number;
  columnsSchema: ColumnSchema;
  onDeleteRow: () => void;
}> = ({ updateOpArgs, idx, selectedOpArgs, columnsSchema, onDeleteRow }) => {
  const isDataBrowserMatchCaseByDefaultEnabled = useIsFeatureFlagEnabled(DATA_BROWSER_MATCH_CASE_BY_DEFAULT);

  const columnUiType = useMemo(() => {
    let colType = FieldConfigDataTypeEnum.String;
    if (selectedOpArgs?.lhs?.columnName) {
      colType = columnsSchema[selectedOpArgs?.lhs?.columnName]?.columnType;
    }
    return colType;
  }, [selectedOpArgs?.lhs?.columnName, columnsSchema]);
  const onChangeLhs = (columnName: string, columnDataType: FieldDataTypeEnum) => {
    const lhs = {
      columnName,
      type: columnDataType,
    };

    updateOpArgs(
      {
        ...selectedOpArgs,
        lhs,

        comparisonOp: '' as CombinedOp,
        rhs: { value: '' },
        config: undefined,
      },
      idx,
    );
  };
  const onMatchCaseChange = (matchCase: boolean) => {
    updateOpArgs({ ...selectedOpArgs, config: { isMatchingCase: matchCase } }, idx);
  };

  const onChangeOp = (op: CombinedOp) => {
    const config = getConfigForOperators(op, isDataBrowserMatchCaseByDefaultEnabled, selectedOpArgs?.lhs?.type);

    updateOpArgs(
      {
        ...selectedOpArgs,
        comparisonOp: op,
        config,
      },
      idx,
    );
  };
  const onChangeRhs = (inputValue: string) => {
    const rhs = {
      value: inputValue,
    };

    updateOpArgs(
      {
        ...selectedOpArgs,
        rhs,
      },
      idx,
    );
  };

  const isUnaryOp = (op: CombinedOp): boolean => {
    return unaryOps.includes(op as UnaryRelOp);
  };

  return (
    <>
      <div className='flex justify-between '>
        <Text size='xsmall'>Filter Where</Text>
        <span>
          <EinvDeleteIcon className={Styles['filter-row-delete-icon']} onClick={onDeleteRow} />
        </span>
      </div>
      <div>
        <ColumnsList columnsSchema={columnsSchema} onChangeLhs={onChangeLhs} selectedLhs={selectedOpArgs.lhs} />
      </div>
      <div className='flex py-2'>
        <OperatorListMemo
          columnType={columnUiType}
          onChangeOp={onChangeOp}
          selectedOpValue={selectedOpArgs.comparisonOp}
        />
        <If condition={!(isUnaryOp(selectedOpArgs.comparisonOp) || opIsBoolean(selectedOpArgs.comparisonOp))}>
          <div className='ml-2 flex-grow'>
            <InputValue
              onChangeRhs={onChangeRhs}
              value={selectedOpArgs?.rhs?.value}
              columnType={columnUiType}
              onMatchCaseChange={onMatchCaseChange}
              matchCase={selectedOpArgs?.config?.isMatchingCase}
            />
          </div>
        </If>
      </div>
    </>
  );
};

type InputValueProps = {
  onChangeRhs: (inputValue: string) => void;
  value?: string | number;
  columnType: FieldConfigDataTypeEnum;
  matchCase?: boolean;
  onMatchCaseChange?: (matchCase: boolean) => void;
};

const InputValue: React.FC<InputValueProps> = ({ onChangeRhs, value, columnType, matchCase, onMatchCaseChange }) => {
  // const [value, setValue] = useState('');
  const onChange = (value: string) => {
    // Handling for decimal
    // if (
    //   [FieldDataTypeEnum.BigDecimal, FieldDataTypeEnum.Decimal, FieldDataTypeEnum.Integer].includes(columnType as any)
    // ) {
    //   const updatedValue = value.replace(/[^0-9.]/g, '');
    //   onChangeRhs(updatedValue);
    // }
    onChangeRhs(value);
  };
  if (columnType === FieldConfigDataTypeEnum.Timestamp || columnType === FieldConfigDataTypeEnum.Date) {
    return (
      <DatePicker
        showTime={columnType === FieldConfigDataTypeEnum.Timestamp}
        className={Styles['filter-value-date']}
        value={value ? dayjs(value) : value}
        onChange={(dateVal, dateStr) => {
          const selectedValue: string = (dateVal as any).format(DateFormats.TIMESTAMP);
          onChangeRhs(selectedValue);
        }}
      />
    );
  } else {
    return (
      <div className={Styles['filter-value-container']}>
        <TextField
          placeholder='XXXX'
          inputWrapperClassName={Styles['filter-value-text']}
          onChange={onChange}
          value={value ? `${value}` : undefined}
          outline
        />
        <If condition={typeof matchCase == 'boolean'}>
          <div className={Styles['match-case-container']}>
            <MatchCase
              matchCase={Boolean(matchCase)}
              onToggle={() => {
                onMatchCaseChange && onMatchCaseChange(!matchCase);
              }}
            />
          </div>
        </If>
      </div>
    );
  }
};

export const FilterRowMemo = FilterRow;
