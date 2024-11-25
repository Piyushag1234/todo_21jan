import { AxiosInstance, AxiosPromise } from 'axios';
import axiosInstance from 'enterprise-shell-remote/AxiosInstance';

import { PublicDocumentReadControllerApi } from 'clients/clear-harvester/api/public-document-read-controller-api';
import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import {
  DocumentFilterDTO,
  DocumentFilterDTOTemplateTypeEnum,
} from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { API_BASE_PATHS } from 'services/constants';

export interface GetDocumentCountsRequestType {
  orgUnitId: string;
  userId: string;
  mode: string;
  templateType: DocumentFilterDTOTemplateTypeEnum;
  documentFilterDTO: DocumentFilterDTO;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  options?: any;
}

export type GetDocumentDataRequestType = GetDocumentCountsRequestType;

class PublicDocumentApiController {
  public PublicDocumentApiServiceController: PublicDocumentReadControllerApi;
  constructor(axiosInstance: AxiosInstance) {
    this.PublicDocumentApiServiceController = new PublicDocumentReadControllerApi(
      undefined,
      API_BASE_PATHS['HARVESTER'],
      axiosInstance,
    );
  }
}

export class PublicDocumentReadApiService extends PublicDocumentApiController {
  constructor(axiosInstance: AxiosInstance) {
    super(axiosInstance);
  }

  public getDocumentCounts = ({
    orgUnitId,
    userId,
    mode,
    templateType,
    documentFilterDTO,
    options,
  }: GetDocumentCountsRequestType): AxiosPromise<DocumentCountSummaryResponse> => {
    return this.PublicDocumentApiServiceController.getDocumentCountStatsUsingPOST(
      mode,
      templateType,
      orgUnitId,
      userId,
      documentFilterDTO,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      options,
    );
  };

  public getDocumentData = ({
    orgUnitId,
    userId,
    mode,
    templateType,
    documentFilterDTO,
    options,
  }: GetDocumentDataRequestType): AxiosPromise<DocumentSummaryResponseDTO[]> => {
    return this.PublicDocumentApiServiceController.getDocumentViewTListUsingPOST(
      mode,
      templateType,
      orgUnitId,
      userId,
      documentFilterDTO,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      undefined,
      options,
    );
  };
}

export const PublicDocumentReadApiServiceInstance = new PublicDocumentReadApiService(axiosInstance);
