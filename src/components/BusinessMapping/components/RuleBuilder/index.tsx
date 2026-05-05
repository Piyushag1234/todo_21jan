import React, { useState, useEffect } from 'react';
import { Button, Select, Input, Space, Row, Col, Card, Empty } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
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

// Only EQ operator is supported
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
        return { rules: [], combineRulesUsing: 'AND' };
      }

      const rules: Rule[] = mapping.filters.map((filter: any, idx: number) => ({
        id: `rule-${idx}`,
        conditions: filter.filters ?
          filter.filters.map((cond: any, cIdx: number) => ({
            id: `condition-${idx}-${cIdx}`,
            field: cond.lhs?.columnName || '',
            operator: cond.comparisonOp || 'EQ',
            value: (cond.rhs?.value !== undefined && cond.rhs?.value !== null && cond.rhs?.value !== '') ? String(cond.rhs.value) : '',
          })) : [],
        combineWith: filter.logicalOp || 'AND',
      }));

      return {
        rules,
        combineRulesUsing: mapping.logicalOp || 'AND',
      };
    } catch (error) {
      console.error('Failed to parse mapping rules:', error, { mapping });
      message.warning('Unable to load existing rules. Displaying empty rule builder.');
      return { rules: [], combineRulesUsing: 'AND' };
    }
      return { rules: [], combineRulesUsing: 'AND' };
    }
  };

  const serializeRulesToApiFormat = (rulesList: Rule[], combine: 'AND' | 'OR') => {
    return {
      exp: '$ENCAPSULATE',
      logicalOp: combine,
      filters: rulesList.map((rule) => ({
        exp: '$ENCAPSULATE',
        logicalOp: rule.combineWith || 'AND',
        filters: rule.conditions.map((cond) => ({
          exp: '$FILTER',
          comparisonOp: cond.operator,
          lhs: {
            type: '$COLUMN',
            columnName: cond.field,
          },
          rhs: {
            type: '$CONSTANT',
            value: cond.value === '' ? cond.value : (cond.value.includes('.') || isNaN(Number(cond.value)) ? cond.value : Number(cond.value)),
          },
        })),
      })),
    };
  };

  const handleAddRule = () => {
    const newRule: Rule = {
      id: `rule-${Date.now()}`,
      conditions: [
        {
          id: `condition-${Date.now()}`,
          field: 'company_code',
          operator: DEFAULT_OPERATOR,
          value: '',
        },
      ],
      combineWith: 'AND',
    };
    const newRules = [...rules, newRule];
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleAddCondition = (ruleId: string) => {
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        const usedFields = rule.conditions.map((c) => c.field);
        const availableField = AVAILABLE_FIELDS.find((f) => !usedFields.includes(f.value));

        return {
          ...rule,
          conditions: [
            ...rule.conditions,
            {
              id: `condition-${Date.now()}`,
              field: availableField?.value || '',
              operator: DEFAULT_OPERATOR,
              value: '',
            },
          ],
        };
      }
      return rule;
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
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        return {
          ...rule,
          conditions: rule.conditions.filter((cond) => cond.id !== conditionId),
        };
      }
      return rule;
    });
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleConditionChange = (
    ruleId: string,
    conditionId: string,
    field: string,
    value: any
  ) => {
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        return {
          ...rule,
          conditions: rule.conditions.map((cond) => {
            if (cond.id === conditionId) {
              return { ...cond, [field]: value };
            }
            return cond;
          }),
        };
      }
      return rule;
    });
    setRules(newRules);
    onChange(serializeRulesToApiFormat(newRules, combineRulesUsing));
  };

  const handleRuleCombineChange = (ruleId: string, value: 'AND' | 'OR') => {
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        return { ...rule, combineWith: value };
      }
      return rule;
    });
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
        <Empty
          description="No rules defined"
          style={{ marginTop: '30px', marginBottom: '30px' }}
        />
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAddRule} block>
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
            <Card
              className={Styles['rule-card']}
              title={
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
                </div>
              }
              extra={
                <DeleteOutlined
                  onClick={() => handleDeleteRule(rule.id)}
                  className={Styles['delete-icon']}
                />
              }
              size="small"
            >
              <div className={Styles['conditions-section']}>
                {rule.conditions.map((condition, conditionIndex) => {
                  const usedFields = rule.conditions
                    .filter((c) => c.id !== condition.id)
                    .map((c) => c.field);

                  const availableOptions = AVAILABLE_FIELDS.map((field) => ({
                    ...field,
                    disabled: usedFields.includes(field.value),
                  }));

                  return (
                    <div key={condition.id} className={Styles['condition-wrapper']}>
                      <Row gutter={8} align="middle" className={Styles['condition-row']}>
                        <Col span={8}>
                          <Select
                            value={condition.field}
                            onChange={(value) =>
                              handleConditionChange(rule.id, condition.id, 'field', value)
                            }
                            options={availableOptions}
                            style={{ width: '100%' }}
                          />
                        </Col>
                        <Col span={15}>
                          <Input
                            value={condition.value}
                            onChange={(e) =>
                              handleConditionChange(
                                rule.id,
                                condition.id,
                                'value',
                                e.target.value
                              )
                            }
                            placeholder="Enter Value"
                          />
                        </Col>
                        <Col span={1}>
                          <Button
                            type="text"
                            danger
                            icon={<DeleteOutlined />}
                            onClick={() =>
                              handleDeleteCondition(rule.id, condition.id)
                            }
                            className={Styles['condition-delete-btn']}
                          />
                        </Col>
                      </Row>
                    </div>
                  );
                })}
              </div>

              <Button
                type="dashed"
                onClick={() => handleAddCondition(rule.id)}
                className={Styles['add-condition-btn']}
              >
                + Add condition to rule
              </Button>
            </Card>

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
        type="dashed"
        icon={<PlusOutlined />}
        onClick={handleAddRule}
        className={Styles['add-rule-btn']}
      >
        Add rule
      </Button>
    </div>
  );
};

export default RuleBuilder;
