import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

const API_BASE_URL = '/api/recon/ultimatum/public/business_hierarchy/v2';

const COMMON_HEADERS = {
  'x-clear-node-type': 'WORKSPACE',
  'x-cleartax-country': 'in',
  'x-cleartax-product': 'GL_STREAM',
  'x-cleartax-source': 'APPCLEAR',
  'x-recon-mode': 'GL_STREAM',
};

export const BUSINESS_MAPPING_QUERY_KEY = 'BusinessMappingControllerApi';

export interface SaveMappingVariables {
  payload: {
    nodeId: string;
    nodeType: string;
    dataType: string;
    mapping: Record<string, any>;
  };
  workspaceId: string;
  orgId: string;
  userId: string;
}

const buildFetchHeaders = (workspaceId: string, orgId: string) => ({
  ...COMMON_HEADERS,
  'x-clear-node-id': workspaceId,
  'x-cleartax-orgunit': orgId,
  'x-organisation-id': orgId,
  'x-workspace-id': workspaceId,
});

const buildSaveHeaders = (workspaceId: string, orgId: string, userId: string) => ({
  ...COMMON_HEADERS,
  'x-clear-node-id': workspaceId,
  'x-cleartax-user': userId,
  'x-cleartax-orgunit': orgId,
  'x-organisation-id': orgId,
  'x-workspace-id': workspaceId,
});

export const useGetBusinessMapping = (
  workspaceId: string,
  orgId: string,
  options?: { onSuccess?: (data: any) => void }
) => {
  return useQuery({
    queryKey: [BUSINESS_MAPPING_QUERY_KEY, 'getBusinessMapping', workspaceId, orgId],
    queryFn: async () => {
      const response = await AxiosInstance.get(API_BASE_URL, {
        headers: buildFetchHeaders(workspaceId, orgId),
      });
      return response.data;
    },
    enabled: Boolean(workspaceId && orgId),
    refetchOnWindowFocus: false,
    onSuccess: options?.onSuccess,
  });
};

export const useUpdateBusinessMapping = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ payload, workspaceId, orgId, userId }: SaveMappingVariables) => {
      const response = await AxiosInstance.put(`${API_BASE_URL}/mapping`, payload, {
        headers: buildSaveHeaders(workspaceId, orgId, userId),
      });
      const data = response?.data;
      if (data?.statusCode >= 400 || (typeof data?.status === 'string' && data.status.includes('ERROR'))) {
        const message = data?.error || (typeof data?.payload === 'string' ? data.payload : null) || 'Failed to save mapping';
        throw Object.assign(new Error(message), { response });
      }
      return response;
    },
    onSuccess: (_, { workspaceId, orgId }) => {
      queryClient.invalidateQueries({ queryKey: [BUSINESS_MAPPING_QUERY_KEY, 'getBusinessMapping', workspaceId, orgId] });
    },
  });
};
