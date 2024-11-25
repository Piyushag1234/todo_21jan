import { Action } from '@cleartax/mint/lib/types/DropdownMenu/types';
import { FitlerStateType } from '@cleartax/mint/lib/types/FilterSidebar/types';

import { DocumentCountSummaryResponse } from 'clients/clear-harvester/models/document-count-summary-response';
import { DocumentFilterDTOTemplateTypeEnum } from 'clients/clear-harvester/models/document-filter-dto';
import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';
import { ResponseTenantProductResponse } from 'clients/ingestion-config-service/models/response-tenant-product-response';

import { ActionDropdownConfig, TCallbacks } from '../types';
import { getFilterPayload } from './filterConfig';

export const getActionDropdownConfig = (
  selectedRecords: Map<string, DocumentSummaryResponseDTO>,
  areAllRecordsSelected: boolean,
  tenantConfig: ResponseTenantProductResponse,
  templateType: DocumentFilterDTOTemplateTypeEnum,
  sheetName: string,
  appliedFilterState: FitlerStateType,
  clearRowSelection: () => void,
  refetchData: () => void,
  mode: string,
  actionDropdownConfig?: ActionDropdownConfig[],
  interactionCallbacks?: TCallbacks,
  documentCountSummary?: DocumentCountSummaryResponse,
): Action[] => {
  return (actionDropdownConfig || [])?.reduce((result: Action[], curr) => {
    const actionList = curr.actions.map((action) => {
      const actionDisabledDueToSelection =
        action.disabledWhenNoSelection && (!selectedRecords || selectedRecords.size === 0) && !areAllRecordsSelected;

      let subAction = undefined;
      if (action.subAction) {
        subAction = {
          ...action.subAction,
          actions: action.subAction.actions.map((subAction) => ({
            ...subAction,
            onActionClick: (id: string, toggleDropDown?: () => void) => {
              const callback = interactionCallbacks?.[subAction?.actionCallbackKey || ''];
              callback &&
                callback({
                  selectedRecords,
                  areAllRecordsSelected,
                  filterState: getFilterPayload(appliedFilterState, tenantConfig, templateType, sheetName),
                  documentCountSummary,
                  actionId: id,
                  templateType,
                  clearRowSelection,
                  refetchData,
                  tenant: tenantConfig?.payload?.tenantType,
                  mode,
                  sheetName,
                });
              if (toggleDropDown) toggleDropDown();
            },
          })),
        };
      }
      return {
        ...action,
        disabled: action.disabled || actionDisabledDueToSelection,
        onActionClick: (id: string, toggleDropDown?: () => void) => {
          const callback = interactionCallbacks?.[action?.actionCallbackKey || ''];
          callback &&
            callback({
              selectedRecords,
              areAllRecordsSelected,
              filterState: getFilterPayload(appliedFilterState, tenantConfig, templateType, sheetName),
              documentCountSummary,
              actionId: id,
              templateType,
              clearRowSelection,
              refetchData,
              tenant: tenantConfig?.payload?.tenantType,
              mode,
              sheetName,
            });
          if (toggleDropDown) toggleDropDown();
        },
        subAction: subAction,
      };
    });
    result.push({ ...curr, actions: actionList || [] });
    return result;
  }, []);
};
