import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';
import { Rule } from '../components/RuleBuilder/types';

const { createFilterConfig, getEncapsulatedFilters, expressionToFilterInterface } = ClearDataBrowserUtils;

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
  const ruleInterfaces = rulesList.map((rule) => ({
    exp: '$ENCAPSULATE',
    logicalOp: rule.combineWith,
    filters: rule.conditions.map((cond) =>
      createFilterConfig(cond.field, 'STRING' as any, cond.operator as any, cond.value, rule.combineWith as any, {
        isMatchingCase: true,
      }),
    ),
  }));

  const generated = getEncapsulatedFilters(ruleInterfaces as any, combine as any)[0];

  // The backend API enforces strictly uppercase 'STRING' for expressionDataType,
  // but clear-data-viewer might inject 'String'. This safely normalizes it.
  const uppercaseDataType = (node: any) => {
    if (!node) return;
    if (node.rhs && typeof node.rhs.dataType === 'string') {
      node.rhs.dataType = node.rhs.dataType.toUpperCase();
    }
    if (node.filters && Array.isArray(node.filters)) {
      node.filters.forEach(uppercaseDataType);
    }
  };
  
  uppercaseDataType(generated);

  return generated;
};

