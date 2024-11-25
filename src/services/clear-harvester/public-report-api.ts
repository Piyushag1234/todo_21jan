import { AxiosInstance, AxiosPromise } from 'axios';
import axiosInstance from 'enterprise-shell-remote/AxiosInstance';

import { PublicReportsControllerApi } from 'clients/clear-harvester/api/public-reports-controller-api';
import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { PublicReportRequestDTO } from 'clients/clear-harvester/models/public-report-request-dto';
import { TenantProductResponseTenantTypeEnum } from 'clients/ingestion-config-service/models/tenant-product-response';
import { API_BASE_PATHS } from 'services/constants';

export interface TriggerDownloadHarvesterReportRequestType {
  mode: string;
  tenant: TenantProductResponseTenantTypeEnum;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  xCleartaxProduct: string;
  reportGenerationRequest: PublicReportRequestDTO;
  nodeId: string;
  nodeType: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
}

export interface DownloadResponseRequestType {
  mode: string;
  activityId: string;
  tenant: TenantProductResponseTenantTypeEnum;
  xCleartaxProduct: string;
  nodeId: string;
  nodeType: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
}

class PublicReportsApiController {
  public PublicReportsApiServiceController: PublicReportsControllerApi;
  constructor(axiosInstance: AxiosInstance) {
    this.PublicReportsApiServiceController = new PublicReportsControllerApi(
      undefined,
      API_BASE_PATHS['HARVESTER'],
      axiosInstance,
    );
  }
}

export class PublicReportsApiService extends PublicReportsApiController {
  constructor(axiosInstance: AxiosInstance) {
    super(axiosInstance);
  }

  public triggerDownloadHarvesterReport = ({
    mode,
    tenant,
    templateType,
    xCleartaxProduct,
    nodeId,
    nodeType,
    reportGenerationRequest,
    options,
  }: TriggerDownloadHarvesterReportRequestType): AxiosPromise<string> => {
    return this.PublicReportsApiServiceController.triggerReportGenerationUsingPOST(
      mode,
      xCleartaxProduct,
      tenant as 'EINVOICEMYPURCHASE' | 'EINVOICEMYSALES' | 'TDSV2PAYABLE',
      nodeId,
      nodeType,
      reportGenerationRequest,
      templateType,
      options,
    );
  };

  public downloadResponse = ({
    activityId,
    mode,
    tenant,
    xCleartaxProduct,
    nodeId,
    nodeType,
    options,
  }: DownloadResponseRequestType): AxiosPromise<string> => {
    return this.PublicReportsApiServiceController.downloadResponseUsingGET(
      activityId,
      mode,
      xCleartaxProduct,
      tenant as 'EINVOICEMYPURCHASE' | 'EINVOICEMYSALES',
      nodeId,
      nodeType,
      '',
      false,
      options,
    );
  };
}

export const PublicReportsApiServiceInstance = new PublicReportsApiService(axiosInstance);
