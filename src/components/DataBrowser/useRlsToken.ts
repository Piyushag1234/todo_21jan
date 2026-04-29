import { useGetPublicRlsToken, useGetPublicRlsTokenV2 } from '@/queries/publicRlsController';
import { Tenant } from '@/queries/types';
import { PRODUCT_NAME } from '../ImportFileDrawer/contants';

interface UseRlsTokenArgs {
  orgId: string;
  workspaceId: string;
  tenant: Tenant;
  ingestionTenant?: string;
  dataType: string;
  product: string;
  gstinNodeIds?: string[];
}

export const useRlsToken = ({
  orgId,
  workspaceId,
  tenant,
  ingestionTenant,
  dataType,
  product,
  gstinNodeIds,
}: UseRlsTokenArgs) => {
  const isGstProduct = product === PRODUCT_NAME.GST;
  const enabled = Boolean(tenant && dataType);
  const nodeId = gstinNodeIds?.join(',');

  const { data: v1Data, isFetching: isFetchingV1 } = useGetPublicRlsToken(
    orgId,
    workspaceId,
    tenant,
    [dataType] as any,
    enabled && !isGstProduct,
    'GSTIN',
    nodeId,
  );

  const { data: v2Data, isFetching: isFetchingV2 } = useGetPublicRlsTokenV2(
    orgId,
    workspaceId,
    ingestionTenant ?? '',
    product,
    [dataType] as any,
    enabled && isGstProduct && Boolean(ingestionTenant),
    'GSTIN',
    nodeId,
  );

  return {
    rlsTokenData: isGstProduct ? v2Data : v1Data,
    isFetchingRlsToken: isGstProduct ? isFetchingV2 : isFetchingV1,
  };
};
