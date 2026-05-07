import { Expression } from 'clear-data-viewer-remote/types/Expression';
import { Field } from 'clear-data-viewer-remote/types/Field';
import { LogicalOp } from 'clear-data-viewer-remote/types/LogicalOp';
import { FieldDataTypeEnum } from 'clients/data-browser-api';
import { expressionToFilterInterface } from 'clear-data-viewer-remote/utils/expressionUtils';
import { Rule } from '../components/RuleBuilder/types';

export const parseApiFormatToState = (mapping: Record<string, any>): { rules: Rule[]; combineRulesUsing: 'AND' | 'OR' } => {
  if (!mapping || typeof mapping !== 'object') {
    return { rules: [], combineRulesUsing: 'AND' };
  }
  try {
    if (!mapping.filters || mapping.filters.length === 0) {
      return { rules: [], combineRulesUsing: 'AND' };
    }
    if (!Array.isArray(mapping.filters)) {
      throw new Error('Invalid mapping format: filters must be an array');
    }

    const filterInterface = expressionToFilterInterface(mapping);
    const rules: Rule[] = filterInterface.filters?.map((filter: any, idx: number) => {
      if (!filter || typeof filter !== 'object') {
        throw new Error(`Invalid filter at index ${idx}`);
      }
      return {
        id: `rule-${idx}`,
        conditions: Array.isArray(filter.filters)
          ? filter.filters.map((cond: any, cIdx: number) => {
              if (!cond?.lhs?.columnName) {
                throw new Error(`Invalid condition at rule ${idx}, condition ${cIdx}: missing column name`);
              }
              return {
                id: `condition-${idx}-${cIdx}`,
                field: cond.lhs.columnName,
                operator: cond.comparisonOp || 'EQ',
                value: (cond.rhs?.value !== undefined && cond.rhs?.value !== null && cond.rhs?.value !== '')
                  ? String(cond.rhs.value)
                  : '',
              };
            })
          : [],
        combineWith: filter.logicalOp || 'AND',
      };
    }) ?? [];
    return { rules, combineRulesUsing: (filterInterface.logicalOp || 'AND') as 'AND' | 'OR' };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to parse mapping rules';
    console.error('Mapping parse error:', message, { mapping });
    throw new Error(`Unable to load mapping rules: ${message}`);
  }
};

export const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => ({
  exp: Expression.ENCAPSULATE,
  logicalOp: combine,
  filters: rulesList.map((rule) => ({
    exp: Expression.ENCAPSULATE,
    logicalOp: rule.combineWith || 'AND',
<<<<<<< HEAD
    filters: rule.conditions.map((cond) => ({
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
      comparisonOp: cond.operator,
      lhs: {
        type: Field.COLUMN,
        columnName: cond.field,
      },
      rhs: {
        dataType: FieldDataTypeEnum.String,
        type: Field.CONSTANT,
        value: cond.value,
      },
    })),
=======
    filters: rule.conditions.map((cond) => ({
      exp: Expression.FILTER,
      logicalOp: LogicalOp.AND,
      comparisonOp: cond.operator,
      lhs: {
        type: Field.COLUMN,
        columnName: cond.field,
      },
      rhs: {
        dataType: FieldDataTypeEnum.String,
        type: Field.CONSTANT,
        value: cond.value,
      },
    })),
>>>>>>> 66b3cfd (fix(BusinessMapping): use clear-data-viewer DSL enums for filter serialization)
  })),
});
