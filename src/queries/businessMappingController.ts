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

export const BUSINESS_MAPPING_QUERY_KEY = 'businessMapping';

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

export const useGetBusinessMapping = (workspaceId: string, orgId: string) => {
  return useQuery({
    queryKey: [BUSINESS_MAPPING_QUERY_KEY, workspaceId, orgId],
    queryFn: () =>
      AxiosInstance.get(API_BASE_URL, {
        headers: buildFetchHeaders(workspaceId, orgId),
      }),
    enabled: Boolean(workspaceId && orgId),
    refetchOnWindowFocus: false,
  });
};

export const useUpdateBusinessMapping = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ payload, workspaceId, orgId, userId }: SaveMappingVariables) =>
      AxiosInstance.put(`${API_BASE_URL}/mapping`, payload, {
        headers: buildSaveHeaders(workspaceId, orgId, userId),
      }),
    onSuccess: (_, { workspaceId, orgId }) => {
      queryClient.invalidateQueries({ queryKey: [BUSINESS_MAPPING_QUERY_KEY, workspaceId, orgId] });
    },
  });
};
