import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';
import { AccessibleHierarchyWithUserDetailsDTO, BusinessMappingConfigControllerApi, Configuration, EditMappingRequest, EditMappingResponse, MappingColumnOption } from '@/clients/recon-ultimatum';
import { getOrgIdFromStorage, getWorkspaceIdFromStorage } from '@/utils/common';

const BASE_URL = `${process.env.RECON_ULTIMATUM_API}`;

const configuration = new Configuration({
  baseOptions: {
    headers: { 'x-recon-mode': 'GL_STREAM' },
  },
});

export const BusinessMappingConfigControllerApiService = new BusinessMappingConfigControllerApi(
  configuration,
  BASE_URL,
  AxiosInstance
);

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

export const useGetMappingOptions = (dataType: 'GL' = 'GL') => {
  return useQuery({
    queryKey: [BUSINESS_MAPPING_QUERY_KEY, 'getMappingOptions', dataType],
    queryFn: () =>
      BusinessMappingConfigControllerApiService.getMappingOptions(dataType).then(
        (res) => (res.data as MappingColumnOption[]) ?? []
      ),
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useGetBusinessMapping = () => {
  const workspaceId = getWorkspaceIdFromStorage();
  const orgId = getOrgIdFromStorage();

  return useQuery({
    queryKey: [BUSINESS_MAPPING_QUERY_KEY, 'getBusinessMapping', workspaceId, orgId],
    queryFn: () =>
      BusinessMappingConfigControllerApiService.getBusinessHierarchy(
        workspaceId,
        orgId,
        workspaceId,
        'WORKSPACE'
      ).then((res) => res.data as unknown as AccessibleHierarchyWithUserDetailsDTO),
    enabled: Boolean(workspaceId && orgId),
    refetchOnWindowFocus: false,
  });
};

export const useUpdateBusinessMapping = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ payload, workspaceId, orgId, userId }: SaveMappingVariables) => {
      const editMappingRequest: EditMappingRequest = {
        nodeId: payload.nodeId,
        nodeType: payload.nodeType as EditMappingRequest['nodeType'],
        dataType: payload.dataType as EditMappingRequest['dataType'],
        mapping: payload.mapping as EditMappingRequest['mapping'],
      };
      const response = await BusinessMappingConfigControllerApiService.saveBusinessMapping(
        workspaceId,
        orgId,
        userId,
        editMappingRequest
      );
      const data = response?.data as EditMappingResponse;
      if (Array.isArray(data?.errors) && data.errors.length > 0) {
        const message = data.errors[0]?.message || 'Failed to save mapping';
        throw Object.assign(new Error(message), {
          response: { data: { payload: data.errors } },
        });
      }
      return response;
    },
    onSuccess: (_, { workspaceId, orgId }) => {
      queryClient.invalidateQueries({ queryKey: [BUSINESS_MAPPING_QUERY_KEY, 'getBusinessMapping', workspaceId, orgId] });
    },
  });
};
