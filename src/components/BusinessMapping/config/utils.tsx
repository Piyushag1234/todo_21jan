import React from 'react';
import { TableRowData } from '../types';
import { FIELD_LABEL_MAP, OPERATOR_LABEL_MAP } from './constants';

export const flattenHierarchyData = (apiResponse: any): TableRowData[] => {
  const flattenedData: TableRowData[] = [];

  const data = apiResponse?.workspaceNodes || apiResponse?.data || apiResponse?.businesses || apiResponse?.hierarchy || [];

  data.forEach((workspace: any) => {
    if (workspace.organisations && Array.isArray(workspace.organisations)) {
      workspace.organisations.forEach((org: any) => {
        const pans = org.pans || [];
        pans.forEach((pan: any) => {
          const panRow: TableRowData = {
            key: pan.id || pan.identifier,
            nodeId: pan.id || pan.identifier,
            nodeType: pan.nodeType || 'PAN',
            name: pan.name || pan.identifier,
            pan: pan.pan || pan.identifier,
            gstin: undefined,
            branchCode: undefined,
            dataType: pan.type || 'PAN',
            mappings: pan.mapping || pan.mappings,
            children: [],
          };

          if (pan.gstins && Array.isArray(pan.gstins)) {
            panRow.children = pan.gstins.map((gstin: any) => {
              const gstinRow: TableRowData = {
                key: gstin.id || gstin.identifier,
                nodeId: gstin.id || gstin.identifier,
                nodeType: gstin.nodeType || 'GSTIN',
                name: `${pan.name || pan.identifier} — ${gstin.name || gstin.identifier}`,
                pan: pan.pan || pan.identifier,
                gstin: gstin.gstin || gstin.identifier,
                branchCode: undefined,
                dataType: gstin.type || 'GSTIN',
                mappings: gstin.mapping || gstin.mappings,
                children: [],
              };

              // Branches are not shown in the hierarchy

              return gstinRow;
            });
          }

          flattenedData.push(panRow);
        });
      });
    }
  });

  return flattenedData;
};

export const filterHierarchyData = (items: TableRowData[], searchText: string): TableRowData[] => {
  if (!searchText) return items;

  const lowerSearch = searchText.toLowerCase();

  const filterRecursive = (itemList: TableRowData[]): TableRowData[] => {
    return itemList
      .filter(
        (item) =>
          item.name.toLowerCase().includes(lowerSearch) ||
          item.pan?.toLowerCase().includes(lowerSearch) ||
          item.gstin?.toLowerCase().includes(lowerSearch) ||
          item.branchCode?.toLowerCase().includes(lowerSearch) ||
          item.dataType?.toLowerCase().includes(lowerSearch)
      )
      .map((item) => ({
        ...item,
        children: item.children && item.children.length > 0 ? filterRecursive(item.children) : undefined,
      }));
  };

  return filterRecursive(items);
};

export const formatFilterToReadable = (filter: any, depth: number = 0, maxDepth: number = 10): React.ReactElement | string => {
  if (!filter) return '';
  if (depth > maxDepth) return <span>[Max nesting depth exceeded]</span>;

  if (filter.exp === '$FILTER') {
    const field = filter.lhs?.columnName || '';
    const value = filter.rhs?.value;
    return (
      <span key={`filter-${depth}`}>
        <span>{FIELD_LABEL_MAP[field] || field}</span>
        <span> {OPERATOR_LABEL_MAP[filter.comparisonOp || 'EQ'] || '='} </span>
        <span>{value}</span>
      </span>
    );
  }

  if (filter.exp === '$ENCAPSULATE' && filter.filters) {
    const logicalOp = filter.logicalOp || 'AND';
    const conditions = filter.filters
      .map((f: any) => formatFilterToReadable(f, depth + 1, maxDepth))
      .filter((s: any) => s !== '' && s !== null);

    if (conditions.length === 0) return '';
    if (conditions.length === 1 && depth === 0) return conditions[0];

    const needsBrackets = depth > 0;
    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span>( </span>}
        {conditions.map((cond: any, idx: number) => (
          <span key={`cond-${depth}-${idx}`}>
            {cond}
            {idx < conditions.length - 1 && <span> {logicalOp} </span>}
          </span>
        ))}
        {needsBrackets && <span> )</span>}
      </span>
    );
  }

  return '';
};
