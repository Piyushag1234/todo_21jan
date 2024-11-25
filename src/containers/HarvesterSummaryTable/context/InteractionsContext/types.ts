import { ActionValue, HarvesterSummaryTableWrapperProps } from 'containers/HarvesterSummaryTable/types';

export enum InteractionContextActionName {
  UPDATE_TABLE_INTERACTION_STATE = 'UPDATE_TABLE_INTERACTION_STATE',
  CLEAR_INTERACTION_STATE = 'CLEAR_INTERACTION_STATE',
}

export interface InteractionStateType {
  /**
   * Interaction Type - string of different types of interactions
   */
  interactionType?: string;
  /**
   * Data & callbacks related to the above interaction. Refer ActionValue type
   */
  interactionDetails?: ActionValue;
}

export interface UpdateViewDocumentInteraction {
  type: InteractionContextActionName.UPDATE_TABLE_INTERACTION_STATE;
  data: {
    interactionType: string;
    interactionDetails?: ActionValue;
    allowedRecordCount?: number;
  };
}

export interface ClearInteractionState {
  type: InteractionContextActionName.CLEAR_INTERACTION_STATE;
}

export type InteractionActions = UpdateViewDocumentInteraction | ClearInteractionState;

export interface InteractionContextType {
  state: InteractionStateType;
  dispatch: React.Dispatch<InteractionActions>;
}

export type HarvesterTablePartialProps = Omit<
  HarvesterSummaryTableWrapperProps,
  'workspaceId' | 'orgId' | 'userId' | 'productName' | 'businessHierarchyNodeIdList' | 'businessHierarchyNodeType'
>;

export type EditModalCloseType = (valueEdited: boolean) => void;
