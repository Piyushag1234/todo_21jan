import { ParsedQs } from 'qs';
import qs from 'qs';
import { generateKeyAndSaveDataToStorage } from './localStorageUtil';

// Common type definition for selected business data
export interface SelectedBusinessData {
  gstinNodeIds: string[];
  panNodeIds: string[];
  nodeType: string;
  returnPeriod: [string, string];
}

/**
 * Extracts the primary node ID from selected business data
 */
export const getPrimaryNodeId = (selectedData: SelectedBusinessData): string => {
  if (selectedData.nodeType === 'GSTIN' && selectedData.gstinNodeIds.length > 0) {
    return selectedData.gstinNodeIds[0];
  }

  if (selectedData.nodeType === 'PAN' && selectedData.panNodeIds.length > 0) {
    return selectedData.panNodeIds[0];
  }

  return '';
};

/**
 * Saves business selection data to local storage
 */
export const saveBusinessDataToStorage = (
  selectedData: SelectedBusinessData,
  nodeId: string,
  pageContext: string,
): string => {
  return generateKeyAndSaveDataToStorage({
    nodeId,
    pageContext,
    data: {
      nodeType: selectedData.nodeType,
      nodeId,
      gstinNodeIds: selectedData.gstinNodeIds,
      panNodeIds: selectedData.panNodeIds,
      returnPeriod: selectedData.returnPeriod,
    },
  });
};

/**
 * Updates URL params while preserving specified existing params
 */
export const buildUpdatedUrlParams = (
  query: ParsedQs | Record<string, string | string[]>,
  storageKey: string,
  excludeParams: string[] = ['nodeType', 'selectedNodeId', 'key'],
): Record<string, string> => {
  const params: Record<string, string> = {};

  // Preserve existing query parameters except excluded ones
  Object.entries(query).forEach(([key, value]) => {
    if (!excludeParams.includes(key)) {
      if (typeof value === 'string') {
        params[key] = value;
      } else if (Array.isArray(value) && value.length > 0 && typeof value[0] === 'string') {
        params[key] = value[0];
      }
    }
  });

  // Add the localStorage key to query params
  params.key = storageKey;

  return params;
};

/**
 * Builds a URL for data browser with appropriate params
 */
export const buildDataBrowserUrl = (view: string, basePath?: string, storageKey?: string): string => {
  const params = new URLSearchParams();
  params.append('view', view);

  if (storageKey) {
    params.append('key', storageKey);
  }

  return `${basePath}${params.toString()}`;

  return `/gl-stream/data-browser?${params.toString()}`;
};
