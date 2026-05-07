import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { Rule } from '../components/RuleBuilder/types';

const { expressionToFilterInterface } = ClearDataBrowserUtils;

// DSL engine (DSLEngine / JooqCommonQueryBuilder.concatConditions) uses prefix-connector logicalOp:
//   result = filters[0]
//   for i >= 1: result = result <filters[i].logicalOp> filters[i]
//
// Consequences:
//   - filters[0].logicalOp is IGNORED (no previous sibling). Convention: set to "AND".
//   - Each subsequent filter's logicalOp is the connector to its preceding sibling.
//   - To get A OR B: put logicalOp: "OR" on B.
//
// Single rule  → flat:   ENCAP > [$FILTER, ...]
// Multiple rules → nested: ENCAP > [$ENCAP > [$FILTER, ...], ...]

export const parseApiFormatToState = (
  mapping: Record<string, any>,
): { rules: Rule[]; combineRulesUsing: 'AND' | 'OR' } => {
  try {
    if (!mapping?.filters?.length) {
      return { rules: [], combineRulesUsing: 'AND' };
    }
    const parsed = expressionToFilterInterface(mapping);
    const allFilters = parsed.filters || [];

    const ruleGroups = allFilters.filter((f: any) => f.exp === '$ENCAPSULATE');
    const flatFilters = allFilters.filter((f: any) => f.exp === '$FILTER');

    const parseConditions = (filterNodes: any[], ruleIdx: number) =>
      filterNodes.map((cond: any, cIdx: number) => ({
        id: `condition-${ruleIdx}-${cIdx}`,
        field: cond.lhs?.columnName || '',
        operator: cond.comparisonOp || 'EQ',
        value: cond.rhs?.value !== undefined ? String(cond.rhs.value) : '',
      }));

    // Inner combine = logicalOp of 2nd $FILTER (prefix connector; 1st is ignored)
    const parseCombineWith = (filterNodes: any[]): 'AND' | 'OR' =>
      filterNodes.length > 1 ? ((filterNodes[1].logicalOp as 'AND' | 'OR') || 'AND') : 'AND';

    let rules: Rule[];

    if (ruleGroups.length > 0) {
      // Nested: each $ENCAPSULATE child is a rule
      rules = ruleGroups.map((ruleGroup: any, idx: number) => {
        const filterNodes = (ruleGroup.filters || []).filter((c: any) => c.exp === '$FILTER');
        return {
          id: `rule-${idx}`,
          conditions: parseConditions(filterNodes, idx),
          combineWith: parseCombineWith(filterNodes),
        };
      });
    } else if (flatFilters.length > 0) {
      // Flat: all $FILTER nodes belong to a single rule
      rules = [
        {
          id: 'rule-0',
          conditions: parseConditions(flatFilters, 0),
          combineWith: parseCombineWith(flatFilters),
        },
      ];
    } else {
      rules = [];
    }

    // Global combine = outer $ENCAPSULATE.logicalOp
    const combineRulesUsing = (parsed.logicalOp || 'AND') as 'AND' | 'OR';

    return { rules, combineRulesUsing };
  } catch (error) {
    console.error('Failed to parse mapping rules:', error, { mapping });
    return { rules: [], combineRulesUsing: 'AND' };
  }
};

export const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => {
  const buildFilter = (cond: Rule['conditions'][number], condIndex: number, combineWith: 'AND' | 'OR') => ({
    exp: '$FILTER',
    comparisonOp: cond.operator,
    // First condition: logicalOp ignored by engine — set to 'AND' by convention.
    // Subsequent: prefix connector = inner combine (AND/OR between conditions within this rule).
    logicalOp: condIndex === 0 ? 'AND' : combineWith,
    lhs: { type: '$COLUMN', columnName: cond.field },
    rhs: { type: '$CONSTANT', value: cond.value },
  });

  if (rulesList.length === 1) {
    // Single rule → flat structure: no per-rule $ENCAPSULATE wrapper
    const rule = rulesList[0];
    return {
      exp: '$ENCAPSULATE',
      logicalOp: combine,
      filters: rule.conditions.map((cond, i) => buildFilter(cond, i, rule.combineWith ?? 'AND')),
    };
  }

  // Multiple rules → nested: each rule gets its own $ENCAPSULATE
  const ruleFilters = rulesList.map((rule, ruleIndex) => ({
    exp: '$ENCAPSULATE',
    // First rule: logicalOp ignored — set to 'AND'.
    // Subsequent: prefix connector = outer combine (AND/OR between rules).
    logicalOp: ruleIndex === 0 ? 'AND' : combine,
    filters: rule.conditions.map((cond, i) => buildFilter(cond, i, rule.combineWith ?? 'AND')),
  }));

  return {
    exp: '$ENCAPSULATE',
    logicalOp: combine,
    filters: ruleFilters,
  };
};
