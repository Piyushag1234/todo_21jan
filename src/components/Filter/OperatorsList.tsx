import React from 'react';
import { DropdownSelect, Text } from '@cleartax/mint';
import { columnTypeOps, opDisplayName } from './filterExp';
import * as Styles from './FilterComponent.module.scss';

import { CombinedOp } from './types';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import { LogicalOp } from 'containers/ClearDataBrowser/types/LogicalOp';

type OperatorListProps = {
  columnType: FieldConfigDataTypeEnum;
  onChangeOp: (op: CombinedOp) => void;
  selectedOpValue: CombinedOp;
};

const defaultValue = 'Select Ops';

const OperatorList: React.FC<OperatorListProps> = ({ columnType, onChangeOp, selectedOpValue }) => {
  return (
    <DropdownSelect
      key={columnType}
      defaultValue={selectedOpValue ? opDisplayName(selectedOpValue) : defaultValue}
      className={Styles['ops-selector']}
    >
      {({ onChange }) => {
        return (
          <>
            {columnTypeOps(columnType).map((op) => (
              <div
                key={op}
                className='py-2 px-4 cursor-pointer'
                onClick={() => {
                  onChange(opDisplayName(op));
                  onChangeOp(op);
                }}
              >
                <Text size='xsmall'>{opDisplayName(op)}</Text>
              </div>
            ))}
          </>
        );
      }}
    </DropdownSelect>
  );
};

export const OperatorListMemo = React.memo(OperatorList);

export type LogicalOpProps = {
  onChangeOp: (op: LogicalOp) => void;
  selectedOp: LogicalOp;
};

const LogicalOperatorList: React.FC<LogicalOpProps> = ({ onChangeOp, selectedOp }) => {
  return (
    <DropdownSelect defaultValue={selectedOp} className={Styles['ops-selector']}>
      {({ onChange }) => {
        return (
          <>
            {[LogicalOp.AND, LogicalOp.OR].map((op) => (
              <div
                key={op}
                className='py-2 px-4 cursor-pointer'
                onClick={() => {
                  onChange(op);
                  onChangeOp(op as LogicalOp);
                }}
              >
                <Text size='xsmall'>{op}</Text>
              </div>
            ))}
          </>
        );
      }}
    </DropdownSelect>
  );
};

export const LogicalOperatorListMemo = React.memo(LogicalOperatorList);
