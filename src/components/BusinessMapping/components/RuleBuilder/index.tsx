import React, { useState, useEffect } from 'react';
import { Button, TextField } from '@cleartax/mint';
import { DeleteSLabelIcon, PlusSLabelIcon } from '@cleartax/ct-icons';
import * as Styles from './RuleBuilder.module.scss';
import { Condition, Rule } from './types';

interface RuleBuilderProps {
  mappings?: Record<string, any>;
  onChange: (mappings: Record<string, any>) => void;
}

const AVAILABLE_FIELDS = [
  { label: 'Company Code', value: 'companycode' },
  { label: 'Business Place', value: 'businessplace' },
  { label: 'Profit Center', value: 'profitcenter' },
  { label: 'Cost Center', value: 'costcenter' },
  { label: 'Division', value: 'division' },
];

const DEFAULT_OPERATOR = 'EQ';

const RuleBuilder: React.FC<RuleBuilderProps> = ({ mappings, onChange }) => {
  const [rules, setRules] = useState<Rule[]>([]);
  const [combineRulesUsing, setCombineRulesUsing] = useState<'AND' | 'OR'>('AND');

  useEffect(() => {
    if (mappings && typeof mappings === 'object') {
      const parsedRules = parseApiFormatToState(mappings);
      setRules(parsedRules.rules);
      setCombineRulesUsing(parsedRules.combineRulesUsing);
    }
  }, [mappings]);

  const parseApiFormatToState = (mapping: Record<string, any>) => {
    try {
      if (!mapping.filters || mapping.filters.length === 0) {
        return { rules: [], combineRulesUsing: 'AND' as const };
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
      return { rules: [], combineRulesUsing: 'AND' as const };
    }
  };

  const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => ({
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

  const handleAddRule = () => {
    const newRules = [
      ...rules,
      {
        id: `rule-${Date.now()}`,
        conditions: [{ id: `condition-${Date.now()}`, field: 'company_code', operator: DEFAULT_OPERATOR, value: '' }],
        combineWith: 'AND' as const,
      },
    ];
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleAddCondition = (ruleId: string) => {
    const newRules = rules.map((rule) => {
      if (rule.id !== ruleId) return rule;
      const usedFields = rule.conditions.map((c) => c.field);
      const availableField = AVAILABLE_FIELDS.find((f) => !usedFields.includes(f.value));
      return {
        ...rule,
        conditions: [
          ...rule.conditions,
          { id: `condition-${Date.now()}`, field: availableField?.value || '', operator: DEFAULT_OPERATOR, value: '' },
        ],
      };
    });
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleDeleteRule = (ruleId: string) => {
    const newRules = rules.filter((rule) => rule.id !== ruleId);
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleDeleteCondition = (ruleId: string, conditionId: string) => {
    const newRules = rules.map((rule) =>
      rule.id === ruleId
        ? { ...rule, conditions: rule.conditions.filter((c) => c.id !== conditionId) }
        : rule
    );
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleConditionChange = (ruleId: string, conditionId: string, field: string, value: any) => {
    const newRules = rules.map((rule) =>
      rule.id === ruleId
        ? { ...rule, conditions: rule.conditions.map((c) => (c.id === conditionId ? { ...c, [field]: value } : c)) }
        : rule
    );
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleRuleCombineChange = (ruleId: string, value: 'AND' | 'OR') => {
    const newRules = rules.map((rule) => (rule.id === ruleId ? { ...rule, combineWith: value } : rule));
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleGlobalCombineChange = (value: 'AND' | 'OR') => {
    setCombineRulesUsing(value);
    onChange(serializeRulesToApiFormat(rules, value));
  };

  if (rules.length === 0) {
    return (
      <div className={Styles['rule-builder']}>
        <div className={Styles['empty-state']}>No rules defined</div>
        <Button hierarchy="filled-primary" size="md" iconLeft={<PlusSLabelIcon />} onClick={handleAddRule}>
          Add First Rule
        </Button>
      </div>
    );
  }

  return (
    <div className={Styles['rule-builder']}>
      <div className={Styles['combine-section']}>
        <span className={Styles['label']}>Combine rules using:</span>
        <div className={Styles['toggle-buttons']}>
          <button
            className={`${Styles['toggle-btn']} ${combineRulesUsing === 'AND' ? Styles['active'] : ''}`}
            onClick={() => handleGlobalCombineChange('AND')}
          >
            AND
          </button>
          <button
            className={`${Styles['toggle-btn']} ${combineRulesUsing === 'OR' ? Styles['active'] : ''}`}
            onClick={() => handleGlobalCombineChange('OR')}
          >
            OR
          </button>
        </div>
      </div>

      <div className={Styles['rules-container']}>
        {rules.map((rule, ruleIndex) => (
          <div key={rule.id}>
            <div className={Styles['rule-card']}>
              <div className={Styles['rule-header']}>
                <span className={Styles['rule-title']}>RULE {ruleIndex + 1}</span>
                {rule.conditions.length > 1 && (
                  <>
                    <span className={Styles['match-text']}>— match ALL of:</span>
                    <div className={Styles['toggle-buttons']}>
                      <button
                        className={`${Styles['toggle-btn']} ${rule.combineWith === 'AND' ? Styles['active'] : ''}`}
                        onClick={() => handleRuleCombineChange(rule.id, 'AND')}
                      >
                        AND
                      </button>
                      <button
                        className={`${Styles['toggle-btn']} ${rule.combineWith === 'OR' ? Styles['active'] : ''}`}
                        onClick={() => handleRuleCombineChange(rule.id, 'OR')}
                      >
                        OR
                      </button>
                    </div>
                  </>
                )}
                <button
                  className={Styles['delete-icon']}
                  onClick={() => handleDeleteRule(rule.id)}
                >
                  <DeleteSLabelIcon />
                </button>
              </div>

              <div className={Styles['conditions-section']}>
                {rule.conditions.map((condition) => {
                  const usedFields = rule.conditions.filter((c) => c.id !== condition.id).map((c) => c.field);
                  return (
                    <div key={condition.id} className={Styles['condition-wrapper']}>
                      <div className={Styles['condition-row']}>
                        <select
                          className={Styles['field-select']}
                          value={condition.field}
                          onChange={(e) => handleConditionChange(rule.id, condition.id, 'field', e.target.value)}
                        >
                          {AVAILABLE_FIELDS.map((f) => (
                            <option key={f.value} value={f.value} disabled={usedFields.includes(f.value)}>
                              {f.label}
                            </option>
                          ))}
                        </select>
                        <TextField
                          outline
                          size="sm"
                          value={condition.value}
                          onChange={(val) => handleConditionChange(rule.id, condition.id, 'value', val)}
                          placeholder="Enter Value"
                          className={Styles['value-input']}
                        />
                        <button
                          className={Styles['condition-delete-btn']}
                          onClick={() => handleDeleteCondition(rule.id, condition.id)}
                        >
                          <DeleteSLabelIcon />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Button
                hierarchy="outlined"
                size="sm"
                onClick={() => handleAddCondition(rule.id)}
                className={Styles['add-condition-btn']}
              >
                + Add condition to rule
              </Button>
            </div>

            {ruleIndex < rules.length - 1 && (
              <div className={Styles['rule-separator']}>
                <span className={Styles['rule-operator']}>{combineRulesUsing}</span>
                <span className={Styles['rule-text']}> between rules</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <Button
        hierarchy="outlined"
        size="md"
        iconLeft={<PlusSLabelIcon />}
        onClick={handleAddRule}
        className={Styles['add-rule-btn']}
      >
        Add rule
      </Button>
    </div>
  );
};

export default RuleBuilder;
