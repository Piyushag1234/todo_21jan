import { InteractionActions, InteractionStateType, InteractionContextActionName } from './types';

export const InteractionStateReducer = (
  state: InteractionStateType,
  action: InteractionActions,
): InteractionStateType => {
  const { type } = action;

  switch (type) {
    case InteractionContextActionName.UPDATE_TABLE_INTERACTION_STATE: {
      const { data } = action;
      return {
        ...state,
        interactionType: data.interactionType,
        interactionDetails: data.interactionDetails,
      };
    }
    case InteractionContextActionName.CLEAR_INTERACTION_STATE:
      return {
        ...state,
        interactionType: undefined,
        interactionDetails: undefined,
      };
    default:
      return state;
  }
};
