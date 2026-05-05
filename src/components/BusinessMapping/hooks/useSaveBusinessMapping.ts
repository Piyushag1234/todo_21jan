import { useState } from 'react';
import { useToast } from 'enterprise-shell-remote/ToastService';
import { getSuccessToastConfig, getErrorToastConfig } from '@/config/notificationConfig';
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
  const { setSubmitting, setEditState } = useBusinessMappingStore();
  const [validationErrors, setValidationErrors] = useState<ValidationError[]>([]);
  const { mutateAsync } = useUpdateBusinessMapping();
  const { Toast } = useToast();

  const saveMapping = async (record: TableRowData, mappings: Record<string, any>) => {
    try {
      setSubmitting(true);
      setValidationErrors([]);

      const workspaceId = sessionStorage.getItem('workspaceId') ?? '';
      const orgId = sessionStorage.getItem('orgId') ?? '';
      const userId = sessionStorage.getItem('userId') ?? '';

      await mutateAsync({
        payload: {
          nodeId: record.nodeId,
          nodeType: record.nodeType,
          dataType: 'GL',
          mapping: mappings,
        },
        workspaceId,
        orgId,
        userId,
      });

      Toast.add(getSuccessToastConfig({ message: 'Business mapping updated successfully' }));
      setEditState({ isOpen: false, record: null });
    } catch (err: any) {
      const errors = err?.response?.data?.payload || [];
      if (Array.isArray(errors) && errors.length > 0) {
        setValidationErrors(errors);
      } else {
        const errorMessage = err?.response?.data?.error || (err instanceof Error ? err.message : 'Failed to save mapping');
        Toast.add(getErrorToastConfig({ message: errorMessage }));
      }
    } finally {
      setSubmitting(false);
    }
  };

  return { saveMapping, validationErrors, setValidationErrors };
};
