import { useCallback } from 'react';
import { message } from 'antd';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { useBusinessMappingContext } from '../states';
import { BusinessMappingActionNames } from '../states/actions';
import { TableRowData } from '../types';
import { API_BASE_URL, COMMON_HEADERS } from '../config/in/constants';
import { useFetchBusinessMapping } from './useFetchBusinessMapping';

export const useSaveBusinessMapping = () => {
  const { dispatchBusinessMappingState } = useBusinessMappingContext();
  const { fetchBusinessMapping } = useFetchBusinessMapping();

  const saveMapping = useCallback(
    async (record: TableRowData, mappings: Record<string, any>) => {
      try {
        dispatchBusinessMappingState({
          type: BusinessMappingActionNames.UPDATE_SUBMITTING,
          submitting: true,
        });

        const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
        const orgId = sessionStorage.getItem('orgId') ?? '';
        const userId = sessionStorage.getItem('userId') ?? '';

        const payload = {
          nodeId: record.nodeId,
          nodeType: record.nodeType,
          dataType: record.dataType,
          mappings,
        };

        await AxiosInstance.put(`${API_BASE_URL}/mapping`, payload, {
          headers: {
            ...COMMON_HEADERS,
            'x-clear-node-id': workspaceId,
            'x-cleartax-user': userId,
            'x-cleartax-orgunit': orgId,
            'x-organisation-id': orgId,
            'x-workspace-id': workspaceId,
          },
        });

        message.success('Business mapping updated successfully');

        dispatchBusinessMappingState({
          type: BusinessMappingActionNames.UPDATE_EDIT_STATE,
          editState: {
            isOpen: false,
            record: null,
          },
        });

        await fetchBusinessMapping();
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to save mapping';
        message.error(`Error: ${errorMessage}`);
        console.error('Error saving mapping:', err);
      } finally {
        dispatchBusinessMappingState({
          type: BusinessMappingActionNames.UPDATE_SUBMITTING,
          submitting: false,
        });
      }
    },
    [dispatchBusinessMappingState, fetchBusinessMapping]
  );

  return { saveMapping };
};
