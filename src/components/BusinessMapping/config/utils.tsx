import React from 'react';
import { TableRowData } from '../types';
import { FIELD_LABEL_MAP, OPERATOR_LABEL_MAP } from './constants';

/**
 * Expected shape from /public/business_hierarchy/v2 (current canonical response):
 *   { workspaceNodes: WorkspaceNode[] }
 *
 * Legacy fallbacks kept for backward compatibility with older API versions that
 * returned the same array under different keys:
 *   v1-ish: { data: [...] }  |  older: { businesses: [...] }  |  earliest: { hierarchy: [...] }
 *
 * TODO: confirm with the backend team that all environments have been migrated to v2
 * and remove the fallback keys once verified.
 */
interface BusinessHierarchyApiResponse {
  workspaceNodes?: any[]; // v2 (current)
  data?: any[];           // legacy
  businesses?: any[];     // legacy
  hierarchy?: any[];      // legacy
}

/**
 * Flattens the workspace hierarchy API response into a flat list of TableRowData.
 * PAN nodes appear as top-level rows; their GSTINs become children.
 */
export const flattenHierarchyData = (apiResponse: BusinessHierarchyApiResponse): TableRowData[] => {
  const flattenedData: TableRowData[] = [];

  const data = apiResponse?.workspaceNodes ?? apiResponse?.data ?? apiResponse?.businesses ?? apiResponse?.hierarchy ?? [];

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
          item.dataType?.toLowerCase().includes(lowerSearch)
      )
      .map((item) => ({
        ...item,
        children: item.children && item.children.length > 0 ? filterRecursive(item.children) : undefined,
      }));
  };

  return filterRecursive(items);
};

/** Converts a DSL filter object (exp: $FILTER / $ENCAPSULATE) into a human-readable React element. */
export const formatFilterToReadable = (filter: any, depth: number = 0, maxDepth: number = 10): React.ReactNode => {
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
    const conditions = (filter.filters as any[])
      .map((f, i) => formatFilterToReadable(f, depth + 1, maxDepth))
      .filter((s) => s !== '' && s !== null);

    if (conditions.length === 0) return '';
    if (conditions.length === 1 && depth === 0) return conditions[0];

    const needsBrackets = depth > 0;
    return (
      <span key={`encap-${depth}`}>
        {needsBrackets && <span>( </span>}
        {conditions.map((cond, idx) => (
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
