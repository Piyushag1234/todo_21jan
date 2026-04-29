export interface Condition {
  id: string;
  field: string;
  operator: string;
  value: string;
}

export interface Rule {
  id: string;
  conditions: Condition[];
  combineWith?: 'AND' | 'OR';
}
