import { useCallback, useState } from 'react';
import { message } from 'antd';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import useBusinessMappingStore from '../store';
import { TableRowData } from '../types';
import { API_BASE_URL, COMMON_HEADERS } from '../config/constants';
import { useFetchBusinessMapping } from './useFetchBusinessMapping';

export interface ValidationError {
  code: string;
  message: string;
  path: string;
  context?: Record<string, any>;
}

export const useSaveBusinessMapping = () => {
  const { setSubmitting, setEditState } = useBusinessMappingStore();
  const { fetchBusinessMapping } = useFetchBusinessMapping();
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);

  const saveMapping = useCallback(
    async (record: TableRowData, mappings: Record<string, any>) => {
      try {
        setSubmitting(true);
        setValidationErrors([]);

        const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
        const orgId = sessionStorage.getItem('orgId') ?? '';
        const userId = sessionStorage.getItem('userId') ?? '';

        const payload = {
          nodeId: record.nodeId,
          nodeType: record.nodeType,
          dataType: 'GL',
          mapping: mappings,
        };

        const response = await AxiosInstance.put(`${API_BASE_URL}/mapping`, payload, {
          headers: {
            ...COMMON_HEADERS,
            'x-clear-node-id': workspaceId,
            'x-cleartax-user': userId,
            'x-cleartax-orgunit': orgId,
            'x-organisation-id': orgId,
            'x-workspace-id': workspaceId,
          },
        });

        // Only show success and close drawer if response is successful
        if (response.status === 200 || response.status === 201) {
          message.success('Business mapping updated successfully');

          setEditState({
            isOpen: false,
            record: null,
          });

          await fetchBusinessMapping();
        }
      } catch (err: any) {
        const errors = err?.response?.data?.payload || [];

        if (Array.isArray(errors) && errors.length > 0) {
          setValidationErrors(errors);
        } else {
          const errorMessage = err?.response?.data?.error || (err instanceof Error ? err.message : 'Failed to save mapping');
          message.error(`Error: ${errorMessage}`);
        }
        console.error('Error saving mapping:', err);
      } finally {
        setSubmitting(false);
      }
    },
    [setSubmitting, setEditState, fetchBusinessMapping]
  );

  return { saveMapping, validationErrors, setValidationErrors };
};
