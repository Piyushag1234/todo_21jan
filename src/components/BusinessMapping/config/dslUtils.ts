import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { Rule } from '../components/RuleBuilder/types';

const { createFilterConfig, getEncapsulatedFilters, expressionToFilterInterface } = ClearDataBrowserUtils;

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
  // Build a nested FilterInterface[] — each rule is an $ENCAPSULATE node containing its conditions.
  // getEncapsulatedFilters (= encapsulateFilters(getFiltersQuery(…))) handles nested $ENCAPSULATE
  // FilterInterfaces recursively, so one call produces the full two-level DSL.
  const ruleInterfaces = rulesList.map((rule) => ({
    exp: '$ENCAPSULATE',
    logicalOp: rule.combineWith,
    filters: rule.conditions.map((cond) =>
      createFilterConfig(cond.field, 'String' as any, cond.operator as any, cond.value, rule.combineWith as any, {
        isMatchingCase: true,
      }),
    ),
  }));
  return getEncapsulatedFilters(ruleInterfaces as any, combine as any)[0];
};
