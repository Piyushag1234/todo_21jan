import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Button, TextField } from '@cleartax/mint';
import { DeleteSLabelIcon, PlusSLabelIcon } from '@cleartax/ct-icons';
import { AVAILABLE_FIELDS } from '../../config/constants';
import { parseApiFormatToState, serializeRulesToApiFormat } from '../../config/dslUtils';
import * as Styles from './RuleBuilder.module.scss';
import { Rule } from './types';

interface RuleBuilderProps {
  mappings?: Record<string, any>;
  onChange: (mappings: Record<string, any>) => void;
}

const DEFAULT_OPERATOR = 'EQ';

const initRules = (mappings?: Record<string, any>): Rule[] => {
  if (mappings && typeof mappings === 'object' && Object.keys(mappings).length > 0) {
    return parseApiFormatToState(mappings).rules;
  }
  return [];
};

const initCombineRulesUsing = (mappings?: Record<string, any>): 'AND' | 'OR' => {
  if (mappings && typeof mappings === 'object' && Object.keys(mappings).length > 0) {
    return parseApiFormatToState(mappings).combineRulesUsing;
  }
  return 'AND';
};

const RuleBuilder: React.FC<RuleBuilderProps> = ({ mappings, onChange }) => {
  const [rules, setRules] = useState<Rule[]>(() => initRules(mappings));
  const [combineRulesUsing, setCombineRulesUsing] = useState<'AND' | 'OR'>(() => initCombineRulesUsing(mappings));

  const combineRef = useRef(combineRulesUsing);
  useEffect(() => { combineRef.current = combineRulesUsing; }, [combineRulesUsing]);

  const handleAddRule = useCallback(() => {
    setRules((prev) => {
      const newRules = [
        ...prev,
        {
          id: `rule-${Date.now()}`,
          conditions: [{ id: `condition-${Date.now()}`, field: AVAILABLE_FIELDS[0].value, operator: DEFAULT_OPERATOR, value: '' }],
          combineWith: 'AND' as const,
        },
      ];
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleAddCondition = useCallback((ruleId: string) => {
    setRules((prev) => {
      const newRules = prev.map((rule) => {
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
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleDeleteRule = useCallback((ruleId: string) => {
    setRules((prev) => {
      const newRules = prev.filter((rule) => rule.id !== ruleId);
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleDeleteCondition = useCallback((ruleId: string, conditionId: string) => {
    setRules((prev) => {
      const newRules = prev.map((rule) =>
        rule.id === ruleId
          ? { ...rule, conditions: rule.conditions.filter((c) => c.id !== conditionId) }
          : rule
      );
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleConditionChange = useCallback((ruleId: string, conditionId: string, field: string, value: string) => {
    setRules((prev) => {
      const newRules = prev.map((rule) =>
        rule.id === ruleId
          ? { ...rule, conditions: rule.conditions.map((c) => (c.id === conditionId ? { ...c, [field]: value } : c)) }
          : rule
      );
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleRuleCombineChange = useCallback((ruleId: string, value: 'AND' | 'OR') => {
    setRules((prev) => {
      const newRules = prev.map((rule) => (rule.id === ruleId ? { ...rule, combineWith: value } : rule));
      onChange(serializeRulesToApiFormat(newRules, combineRef.current));
      return newRules;
    });
  }, [onChange]);

  const handleGlobalCombineChange = useCallback((value: 'AND' | 'OR') => {
    setCombineRulesUsing(value);
    setRules((prev) => {
      onChange(serializeRulesToApiFormat(prev, value));
      return prev;
    });
  }, [onChange]);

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

              <div className={Styles['card-body']}>
                <div className={Styles['conditions-section']}>
                  {rule.conditions.map((condition) => {
                    const usedFields = rule.conditions.filter((c) => c.id !== condition.id).map((c) => c.field);
                    return (
                      <div key={condition.id} className={Styles['condition-row']}>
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
                    );
                  })}
                </div>

                <Button
                  hierarchy="outlined-secondary"
                  size="sm"
                  onClick={() => handleAddCondition(rule.id)}
                  className={Styles['add-condition-btn']}
                >
                  + Add condition to rule
                </Button>
              </div>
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
        hierarchy="outlined-secondary"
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

export default React.memo(RuleBuilder);
