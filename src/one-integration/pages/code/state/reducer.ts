import { EditorState, ACTIONS } from './type';
import { EDITOR_ACTIONS } from './action';

export const initialEditorState: EditorState = {
  code: '',
  root: null,
};

export const codeEditorReducer = (state: EditorState, action: ACTIONS): EditorState => {
  switch (action.type) {
    case EDITOR_ACTIONS.SET_CODE:
      return {
        ...state,
        code: action.code,
      };
    case EDITOR_ACTIONS.SET_SELECTED_FILE:
      return {
        ...state,
        selectedFile: action.selectedFile,
      };
    case EDITOR_ACTIONS.SET_ROOT_DIR:
      return {
        ...state,
        root: action.root,
      };
    default:
      return state;
  }
};
