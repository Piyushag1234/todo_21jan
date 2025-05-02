import { PublicBusinessHierarchyControllerApi } from '@/clients/ct-orchestrator-api';
import AxiosInstance from 'enterprise-shell-remote/AxiosInstance';

const BASE_URL = '/api/enterprise-orchestrator';

export const BusinessHierarchyControllerService = new PublicBusinessHierarchyControllerApi(
  undefined,
  BASE_URL,
  AxiosInstance,
);
