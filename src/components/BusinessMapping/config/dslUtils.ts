import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { Rule } from '../components/RuleBuilder/types';

const { encapsulateFilters, expressionToFilterInterface } = ClearDataBrowserUtils;

export const parseApiFormatToState = (
  mapping: Record<string, any>,
): { rules: Rule[]; combineRulesUsing: 'AND' | 'OR' } => {
  try {
    if (!mapping?.filters?.length) {
      return { rules: [], combineRulesUsing: 'AND' };
    }
    const parsed = expressionToFilterInterface(mapping);
    const rules: Rule[] = (parsed.filters || [])
      .filter((ruleGroup: any) => ruleGroup.exp === '$ENCAPSULATE')
      .map((ruleGroup: any, idx: number) => ({
        id: `rule-${idx}`,
        conditions: (ruleGroup.filters || [])
          .filter((cond: any) => cond.exp === '$FILTER')
          .map((cond: any, cIdx: number) => ({
            id: `condition-${idx}-${cIdx}`,
            field: cond.lhs?.columnName || '',
            operator: cond.comparisonOp || 'EQ',
            value: cond.rhs?.value !== undefined ? String(cond.rhs.value) : '',
          })),
        combineWith: (ruleGroup.logicalOp || 'AND') as 'AND' | 'OR',
      }));
    return { rules, combineRulesUsing: (parsed.logicalOp || 'AND') as 'AND' | 'OR' };
  } catch (error) {
    console.error('Failed to parse mapping rules:', error, { mapping });
    return { rules: [], combineRulesUsing: 'AND' };
  }
};

export const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => {
  // encapsulateFilters is purely structural — no field transformation, no dataType injection.
  // getFiltersQuery (data-browser pipeline) adds rhs.dataType using FieldDataTypeEnum ('String'),
  // but the recon-ultimatum API validates against ExpressionDataTypeEnum ('STRING') and rejects it.
  const ruleFilters = rulesList.map((rule) => {
    const conditionFilters = rule.conditions.map((cond) => ({
      exp: '$FILTER',
      comparisonOp: cond.operator,
      lhs: { type: '$COLUMN', columnName: cond.field },
      rhs: { type: '$CONSTANT', value: cond.value },
    }));
    return encapsulateFilters(conditionFilters as any, rule.combineWith as any)[0];
  });
  return encapsulateFilters(ruleFilters as any, combine as any)[0];
};
