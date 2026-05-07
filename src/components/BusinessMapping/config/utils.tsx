import React from 'react';
import { AccessibleHierarchyWithUserDetailsDTO } from '@/clients/recon-ultimatum';
import { TableRowData } from '../types';
import { OPERATOR_LABEL_MAP } from './constants';
import * as mappingCellStyles from '../components/BusinessMappingTable/components/MappingCell/MappingCell.module.scss';

/**
 * Flattens the workspace hierarchy API response into a flat list of TableRowData.
 * PAN nodes appear as top-level rows; their GSTINs become children.
 */
export const flattenHierarchyData = (apiResponse: AccessibleHierarchyWithUserDetailsDTO): TableRowData[] => {
  const flattenedData: TableRowData[] = [];

  const workspaceNodes = apiResponse?.workspaceNodes ?? [];

  workspaceNodes.forEach((workspace: any) => {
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
            panRow.children = pan.gstins.map((gstin: any) => ({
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
            }));
          }

          flattenedData.push(panRow);
        });
      });
    }
  });

  return flattenedData;
};

/** Recursively filters hierarchy rows by name, PAN, GSTIN, branchCode, or dataType. */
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
          item.dataType?.toLowerCase().includes(lowerSearch),
      )
      .map((item) => ({
        ...item,
        children: item.children && item.children.length > 0 ? filterRecursive(item.children) : undefined,
      }));
  };

  return filterRecursive(items);
};

/** Converts a DSL filter object (exp: $FILTER / $ENCAPSULATE) into a human-readable React element. */
export const formatFilterToReadable = (
  filter: any,
  fieldLabelMap: Record<string, string> = {},
  depth = 0,
  maxDepth = 10,
): React.ReactNode => {
  if (!filter) return '';
  if (depth > maxDepth) return <span>[Max nesting depth exceeded]</span>;

  if (filter.exp === '$FILTER') {
    const field = filter.lhs?.columnName || '';
    const value = filter.rhs?.value;
    return (
      <span key={`filter-${depth}`}>
        <span className={mappingCellStyles['filter-token']}>{fieldLabelMap[field] || field}</span>
        <span className={mappingCellStyles['operator-gap']}>
          {OPERATOR_LABEL_MAP[filter.comparisonOp || 'EQ'] || '='}
        </span>
        <span className={`${mappingCellStyles['filter-token']} ${mappingCellStyles['value-token']}`}>{value}</span>
      </span>
    );
  }

  if (filter.exp === '$ENCAPSULATE' && filter.filters) {
    // DSL uses prefix-connector logicalOp: each child's logicalOp is the operator connecting
    // it to its preceding sibling. The first child's logicalOp is ignored by the engine.
    const childFilters = filter.filters as any[];
    const rendered: { node: React.ReactNode; connector: string }[] = [];
    childFilters.forEach((child, idx) => {
      const node = formatFilterToReadable(child, fieldLabelMap, depth + 1, maxDepth);
      if (node !== '' && node !== null) {
        rendered.push({ node, connector: idx === 0 ? 'AND' : (child.logicalOp || 'AND') });
      }
    });

    if (rendered.length === 0) return '';
    if (rendered.length === 1 && depth === 0) return rendered[0].node;

    const needsBrackets = depth > 0;
    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span className={mappingCellStyles['bracket']}>(</span>}
        {rendered.map((item, idx) => (
          <span key={`cond-${depth}-${idx}`}>
            {idx > 0 && <span className={mappingCellStyles['logical-op-token']}>{item.connector}</span>}
            {item.node}
          </span>
        ))}
        {needsBrackets && <span className={mappingCellStyles['bracket']}>)</span>}
      </span>
    );
  }

  return '';
};
