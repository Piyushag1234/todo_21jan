import { useState } from 'react';
import { useToast } from 'enterprise-shell-remote/ToastService';
import { getSuccessToastConfig, getErrorToastConfig } from '@/config/notificationConfig';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage, getUserIdFromStorage } from '@/utils/common';
import { useUpdateBusinessMapping } from '@/queries/businessMappingController';
import useBusinessMappingStore from '../store';
import { TableRowData } from '../types';

export interface ValidationError {
  code: string;
  message: string;
  path: string;
  context?: Record<string, any>;
}

export const useSaveBusinessMapping = () => {
  const { setEditState } = useBusinessMappingStore();
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const { mutate, isLoading: isPending } = useUpdateBusinessMapping();
  const { Toast } = useToast();

  const workspaceId = getWorkspaceIdFromStorage();
  const orgId = getOrgIdFromStorage();
  const userId = getUserIdFromStorage();

  const saveMapping = (record: TableRowData, mappings: Record<string, any>) => {
    setValidationErrors([]);
    mutate(
      {
        payload: { nodeId: record.nodeId, nodeType: record.nodeType, dataType: 'GL', mapping: mappings },
        workspaceId,
        orgId,
        userId,
      },
      {
        onSuccess: () => {
          Toast.add(getSuccessToastConfig({ message: 'Business mapping updated successfully' }));
          setEditState({ isOpen: false, record: null });
        },
        onError: (err: any) => {
          const errors = err?.response?.data?.payload || [];
          if (Array.isArray(errors) && errors.length > 0) {
            setValidationErrors(errors);
            const message = errors.map((e: ValidationError) => e.message).filter(Boolean).join('; ') || 'Failed to save mapping';
            Toast.add(getErrorToastConfig({ message }));
          } else {
            const errorMessage = err?.response?.data?.error || (err instanceof Error ? err.message : 'Failed to save mapping');
            Toast.add(getErrorToastConfig({ message: errorMessage }));
          }
        },
      }
    );
  };

  return { saveMapping, validationErrors, setValidationErrors, isPending };
};
