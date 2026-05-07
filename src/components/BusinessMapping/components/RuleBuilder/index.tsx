import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { Button, TextField, Banner, BannerStatus, Spinner } from '@cleartax/mint';
import { Trash01SBodytextIcon, PlusSLabelIcon } from '@cleartax/ct-icons';
import { NODE_TYPES } from '../../config/constants';
import { parseApiFormatToState, serializeRulesToApiFormat } from '../../config/dslUtils';
import { useFieldOptions } from '../../hooks/useFieldOptions';
import * as Styles from './RuleBuilder.module.scss';
import { Rule } from './types';

interface RuleBuilderProps {
  nodeType?: string;
  mappings?: Record<string, any>;
  onChange: (mappings: Record<string, any>) => void;
}

const DEFAULT_OPERATOR = 'EQ';
const PAN_ALLOWED_FIELD = 'companycode';

const initRules = (mappings?: Record<string, any>, nodeType?: string): Rule[] => {
  if (mappings && typeof mappings === 'object' && Object.keys(mappings).length > 0) {
    try {
      const parsed = parseApiFormatToState(mappings).rules;
      if (nodeType === NODE_TYPES.PAN && parsed.length > 1) {
        return parsed.slice(0, 1);
      }
      return parsed;
    } catch (error) {
      console.error('Failed to parse existing rules:', error);
      return [];
    }
  }
  return [];
};

const initCombineRulesUsing = (mappings?: Record<string, any>): 'AND' | 'OR' => {
  if (mappings && typeof mappings === 'object' && Object.keys(mappings).length > 0) {
    try {
      return parseApiFormatToState(mappings).combineRulesUsing;
    } catch (error) {
      console.error('Failed to parse combine rule:', error);
      return 'AND';
    }
  }
  return 'AND';
};

const RuleBuilder: React.FC<RuleBuilderProps> = ({ nodeType, mappings, onChange }) => {
  const [rules, setRules] = useState<Rule[]>(() => initRules(mappings, nodeType));
  const [combineRulesUsing, setCombineRulesUsing] = useState<'AND' | 'OR'>(() => initCombineRulesUsing(mappings));
  const [parseError, setParseError] = useState<string | null>(null);

  const combineRulesUsingRef = useRef(combineRulesUsing);
  useEffect(() => {
    combineRulesUsingRef.current = combineRulesUsing;
  }, [combineRulesUsing]);

  const { fields: allFields, isLoading: fieldsLoading, error: fieldsError } = useFieldOptions();

  useEffect(() => {
    if (mappings && typeof mappings === 'object' && Object.keys(mappings).length > 0) {
      try {
        const parsed = parseApiFormatToState(mappings);
        let parsedRules = parsed.rules;
        if (nodeType === NODE_TYPES.PAN && parsedRules.length > 1) {
          parsedRules = parsedRules.slice(0, 1);
        }
        setRules(parsedRules);
        setCombineRulesUsing(parsed.combineRulesUsing);
        setParseError(null);
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Failed to parse mapping rules';
        setParseError(message);
      }
    } else {
      setRules([]);
      setCombineRulesUsing('AND');
      setParseError(null);
    }
  }, [mappings, nodeType]);

  const availableFields = useMemo(
    () => (nodeType === NODE_TYPES.PAN ? allFields.filter((f) => f.value === PAN_ALLOWED_FIELD) : allFields),
    [nodeType, allFields],
  );

  const updateRules = useCallback(
    (updater: (prev: Rule[]) => Rule[]) => {
      setRules((prev) => {
        const newRules = updater(prev);
        onChange(serializeRulesToApiFormat(newRules, combineRulesUsingRef.current));
        return newRules;
      });
    },
    [onChange],
  );

  const handleAddRule = useCallback(() => {
    if (availableFields.length === 0) return;
    updateRules((prev) => [
      ...prev,
      {
        id: `rule-${Date.now()}`,
        conditions: [
          { id: `condition-${Date.now()}`, field: availableFields[0].value, operator: DEFAULT_OPERATOR, value: '' },
        ],
        combineWith: 'AND' as const,
      },
    ]);
  }, [updateRules, availableFields]);

  const handleAddCondition = useCallback(
    (ruleId: string) => {
      updateRules((prev) =>
        prev.map((rule) => {
          if (rule.id !== ruleId) return rule;
          const usedFields = rule.conditions.map((c) => c.field);
          const availableField = availableFields.find((f) => !usedFields.includes(f.value));
          if (!availableField) return rule;
          return {
            ...rule,
            conditions: [
              ...rule.conditions,
              { id: `condition-${Date.now()}`, field: availableField.value, operator: DEFAULT_OPERATOR, value: '' },
            ],
          };
        }),
      );
    },
    [updateRules, availableFields],
  );

  const handleDeleteRule = useCallback(
    (ruleId: string) => {
      updateRules((prev) => prev.filter((rule) => rule.id !== ruleId));
    },
    [updateRules],
  );

  const handleDeleteCondition = useCallback(
    (ruleId: string, conditionId: string) => {
      updateRules((prev) =>
        prev.map((rule) =>
          rule.id === ruleId ? { ...rule, conditions: rule.conditions.filter((c) => c.id !== conditionId) } : rule,
        ),
      );
    },
    [updateRules],
  );

  const handleConditionChange = useCallback(
    (ruleId: string, conditionId: string, field: string, value: string) => {
      updateRules((prev) =>
        prev.map((rule) =>
          rule.id === ruleId
            ? { ...rule, conditions: rule.conditions.map((c) => (c.id === conditionId ? { ...c, [field]: value } : c)) }
            : rule,
        ),
      );
    },
    [updateRules],
  );

  const handleRuleCombineChange = useCallback(
    (ruleId: string, value: 'AND' | 'OR') => {
      updateRules((prev) => prev.map((rule) => (rule.id === ruleId ? { ...rule, combineWith: value } : rule)));
    },
    [updateRules],
  );

  const handleGlobalCombineChange = useCallback(
    (value: 'AND' | 'OR') => {
      setCombineRulesUsing(value);
      setRules((prev) => {
        onChange(serializeRulesToApiFormat(prev, value));
        return prev;
      });
    },
    [onChange],
  );

  const isPanLevel = nodeType === NODE_TYPES.PAN;

  if (parseError) {
    return (
      <div className={Styles['rule-builder']}>
        <Banner status={BannerStatus.Failure} text={parseError} />
      </div>
    );
  }

  if (fieldsError) {
    return (
      <div className={Styles['rule-builder']}>
        <Banner status={BannerStatus.Failure} text='Failed to load available fields. Please try again.' />
      </div>
    );
  }

  if (fieldsLoading) {
    return (
      <div className={Styles['rule-builder']}>
        <div className={Styles['loading-state']}>
          <Spinner />
          <span>Loading available fields...</span>
        </div>
      </div>
    );
  }

  if (rules.length === 0) {
    return (
      <div className={Styles['rule-builder']}>
        <div className={Styles['empty-state']}>No rules defined</div>
        <Button hierarchy='filled-primary' size='md' iconLeft={<PlusSLabelIcon />} onClick={handleAddRule}>
          Add First Rule
        </Button>
      </div>
    );
  }

  return (
    <div className={Styles['rule-builder']}>
      {!isPanLevel && (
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
      )}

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
                  aria-label={`Delete rule ${ruleIndex + 1}`}
                >
                  <Trash01SBodytextIcon />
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
                          {availableFields?.map((f) => (
                            <option key={f.value} value={f.value} disabled={usedFields.includes(f.value)}>
                              {f.label}
                            </option>
                          ))}
                        </select>
                        <TextField
                          outline
                          size='sm'
                          value={condition.value}
                          onChange={(val) => handleConditionChange(rule.id, condition.id, 'value', val)}
                          placeholder='Enter Value'
                          className={Styles['value-input']}
                        />
                        <button
                          className={Styles['condition-delete-btn']}
                          onClick={() => handleDeleteCondition(rule.id, condition.id)}
                          aria-label={`Delete condition for ${condition.field}`}
                        >
                          <Trash01SBodytextIcon />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {rule.conditions.length < (availableFields?.length ?? 0) && (
                  <Button
                    hierarchy='outlined-secondary'
                    size='sm'
                    onClick={() => handleAddCondition(rule.id)}
                    className={Styles['add-condition-btn']}
                  >
                    + Add condition to rule
                  </Button>
                )}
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

      {!isPanLevel && (
        <Button
          hierarchy='outlined-secondary'
          size='md'
          iconLeft={<PlusSLabelIcon />}
          onClick={handleAddRule}
          className={Styles['add-rule-btn']}
        >
          Add rule
        </Button>
      )}
    </div>
  );
};

export default React.memo(RuleBuilder);
