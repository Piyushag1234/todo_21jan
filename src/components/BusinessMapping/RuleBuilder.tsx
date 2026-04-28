import React, { useState, useEffect } from 'react';
import { Button, Select, Input, Space, Row, Col, Divider, Card, Empty } from 'antd';
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import * as Styles from './ruleBuilder.module.scss';

interface Condition {
  id: string;
  field: string;
  operator: string;
  value: string;
}

interface Rule {
  id: string;
  conditions: Condition[];
  combineWith?: 'AND' | 'OR';
}

interface RuleBuilderProps {
  mappings?: Record<string, any>;
  onChange: (mappings: Record<string, any>) => void;
}

const AVAILABLE_FIELDS = [
  { label: 'Company Code', value: 'Company Code' },
  { label: 'Business Place', value: 'Business Place' },
  { label: 'Profit Center', value: 'Profit Center' },
  { label: 'Cost Center', value: 'Cost Center' },
  { label: 'Division', value: 'Division' },
];

const OPERATORS = [
  { label: '=', value: '=' },
  { label: '!=', value: '!=' },
  { label: '>', value: '>' },
  { label: '<', value: '<' },
  { label: '>=', value: '>=' },
  { label: '<=', value: '<=' },
];

const RuleBuilder: React.FC<RuleBuilderProps> = ({ mappings, onChange }) => {
  const [rules, setRules] = useState<Rule[]>([]);
  const [combineRulesUsing, setCombineRulesUsing] = useState<'AND' | 'OR'>('AND');

  useEffect(() => {
    if (mappings && typeof mappings === 'object') {
      const parsedRules = parseRulesToState(mappings);
      setRules(parsedRules.rules);
      setCombineRulesUsing(parsedRules.combineRulesUsing);
    }
  }, [mappings]);

  const parseRulesToState = (mappings: Record<string, any>) => {
    try {
      if (mappings.rules && Array.isArray(mappings.rules)) {
        return {
          rules: mappings.rules.map((rule: any, idx: number) => ({
            id: rule.id || `rule-${idx}`,
            conditions: rule.conditions || [],
            combineWith: rule.combineWith || 'AND',
          })),
          combineRulesUsing: mappings.combineRulesUsing || 'AND',
        };
      }
      return { rules: [], combineRulesUsing: 'AND' };
    } catch {
      return { rules: [], combineRulesUsing: 'AND' };
    }
  };

  const serializeRules = (rulesList: Rule[], combine: 'AND' | 'OR') => {
    return {
      combineRulesUsing: combine,
      rules: rulesList.map((rule) => ({
        id: rule.id,
        conditions: rule.conditions,
        combineWith: rule.combineWith || 'AND',
      })),
    };
  };

  const handleAddRule = () => {
    const newRule: Rule = {
      id: `rule-${Date.now()}`,
      conditions: [
        {
          id: `condition-${Date.now()}`,
          field: 'Company Code',
          operator: '=',
          value: '',
        },
      ],
      combineWith: 'AND',
    };
    const newRules = [...rules, newRule];
    setRules(newRules);
    onChange(serializeRules(newRules, combineRulesUsing));
  };

  const handleAddCondition = (ruleId: string) => {
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        return {
          ...rule,
          conditions: [
            ...rule.conditions,
            {
              id: `condition-${Date.now()}`,
              field: 'Company Code',
              operator: '=',
              value: '',
            },
          ],
        };
      }
      return rule;
    });
    setRules(newRules);
    onChange(serializeRules(newRules, combineRulesUsing));
  };

  const handleDeleteRule = (ruleId: string) => {
    const newRules = rules.filter((rule) => rule.id !== ruleId);
    setRules(newRules);
    onChange(serializeRules(newRules, combineRulesUsing));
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
    onChange(serializeRules(newRules, combineRulesUsing));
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
    onChange(serializeRules(newRules, combineRulesUsing));
  };

  const handleRuleCombineChange = (ruleId: string, value: 'AND' | 'OR') => {
    const newRules = rules.map((rule) => {
      if (rule.id === ruleId) {
        return { ...rule, combineWith: value };
      }
      return rule;
    });
    setRules(newRules);
    onChange(serializeRules(newRules, combineRulesUsing));
  };

  const handleGlobalCombineChange = (value: 'AND' | 'OR') => {
    setCombineRulesUsing(value);
    onChange(serializeRules(rules, value));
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
        <Select
          value={combineRulesUsing}
          onChange={handleGlobalCombineChange}
          style={{ width: '100px' }}
          options={[
            { label: 'AND', value: 'AND' },
            { label: 'OR', value: 'OR' },
          ]}
        />
      </div>

      <div className={Styles['rules-container']}>
        {rules.map((rule, ruleIndex) => (
          <div key={rule.id}>
            <Card
              className={Styles['rule-card']}
              title={`RULE ${ruleIndex + 1}`}
              extra={
                <DeleteOutlined
                  onClick={() => handleDeleteRule(rule.id)}
                  className={Styles['delete-icon']}
                />
              }
              size="small"
            >
              <div className={Styles['conditions-section']}>
                {rule.conditions.map((condition, conditionIndex) => (
                  <Row key={condition.id} gutter={8} align="middle" className={Styles['condition-row']}>
                    <Col span={8}>
                      <Select
                        value={condition.field}
                        onChange={(value) =>
                          handleConditionChange(rule.id, condition.id, 'field', value)
                        }
                        options={AVAILABLE_FIELDS}
                        style={{ width: '100%' }}
                      />
                    </Col>
                    <Col span={4}>
                      <Select
                        value={condition.operator}
                        onChange={(value) =>
                          handleConditionChange(rule.id, condition.id, 'operator', value)
                        }
                        options={OPERATORS}
                        style={{ width: '100%' }}
                      />
                    </Col>
                    <Col span={8}>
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
                        placeholder="Enter value"
                      />
                    </Col>
                    <Col span={4}>
                      <Button
                        type="text"
                        danger
                        icon={<DeleteOutlined />}
                        onClick={() =>
                          handleDeleteCondition(rule.id, condition.id)
                        }
                        block
                      />
                    </Col>
                  </Row>
                ))}
              </div>

              <Button
                type="dashed"
                block
                onClick={() => handleAddCondition(rule.id)}
                className={Styles['add-condition-btn']}
              >
                + Add condition to rule
              </Button>

              {ruleIndex < rules.length - 1 && (
                <div className={Styles['between-rules']}>
                  <div className={Styles['between-label']}>
                    {combineRulesUsing} between rules
                  </div>
                </div>
              )}
            </Card>

            {ruleIndex < rules.length - 1 && (
              <div className={Styles['rule-separator']}>
                <span>{combineRulesUsing}</span>
              </div>
            )}
          </div>
        ))}
      </div>

      <Button
        type="dashed"
        icon={<PlusOutlined />}
        onClick={handleAddRule}
        block
        className={Styles['add-rule-btn']}
      >
        + Add rule
      </Button>
    </div>
  );
};

export default RuleBuilder;
