import { Rule } from '../components/RuleBuilder/types';

export const parseApiFormatToState = (mapping: Record<string, any>): { rules: Rule[]; combineRulesUsing: 'AND' | 'OR' } => {
  try {
    if (!mapping.filters || mapping.filters.length === 0) {
      return { rules: [], combineRulesUsing: 'AND' };
    }
    const rules: Rule[] = mapping.filters.map((filter: any, idx: number) => ({
      id: `rule-${idx}`,
      conditions: filter.filters
        ? filter.filters.map((cond: any, cIdx: number) => ({
            id: `condition-${idx}-${cIdx}`,
            field: cond.lhs?.columnName || '',
            operator: cond.comparisonOp || 'EQ',
            value: (cond.rhs?.value !== undefined && cond.rhs?.value !== null && cond.rhs?.value !== '')
              ? String(cond.rhs.value)
              : '',
          }))
        : [],
      combineWith: filter.logicalOp || 'AND',
    }));
    return { rules, combineRulesUsing: (mapping.logicalOp || 'AND') as 'AND' | 'OR' };
  } catch (error) {
    console.error('Failed to parse mapping rules:', error, { mapping });
    return { rules: [], combineRulesUsing: 'AND' };
  }
};

export const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => ({
  exp: '$ENCAPSULATE',
  logicalOp: combine,
  filters: rulesList.map((rule) => ({
    exp: '$ENCAPSULATE',
    logicalOp: rule.combineWith || 'AND',
    filters: rule.conditions.map((cond) => ({
      exp: '$FILTER',
      comparisonOp: cond.operator,
      lhs: { type: '$COLUMN', columnName: cond.field },
      rhs: { type: '$CONSTANT', value: cond.value },
    })),
  })),
});
