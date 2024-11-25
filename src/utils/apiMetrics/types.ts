export type ApiMetricsPayload = {
  orgId: string;
  userId: string;
  workspaceId: string;
  country: string;
  username: string;
  product: string;
  tenant: string;
  source: string;
  status: number;
  duration: number;
  url: string;
  _id: string;
  created_at: string; // ISO date string
  requestId: string;
  payloadSize: number;
  compressedResponseSize: number;
  uncompressedResponseSize: number;
  errorMessage: string;
  pageUrl: string;
};
