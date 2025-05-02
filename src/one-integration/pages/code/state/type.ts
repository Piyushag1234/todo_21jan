import { Directory, File } from 'one-integration/utils/file-tree';
import { EDITOR_ACTIONS } from './action';

export type EditorState = {
  code: string;
  root?: Directory | null;
  selectedFile?: File;
};

interface SET_CODE {
  type: EDITOR_ACTIONS.SET_CODE;
  code: string;
}

interface SET_ROOT_DIR {
  type: EDITOR_ACTIONS.SET_ROOT_DIR;
  root: EditorState['root'];
}

interface SET_SELECTED_FILE {
  type: EDITOR_ACTIONS.SET_SELECTED_FILE;
  selectedFile: EditorState['selectedFile'];
}

export type ACTIONS = SET_CODE | SET_SELECTED_FILE | SET_ROOT_DIR;

export type CodeEditorContextType = {
  state: EditorState;
  dispatch: React.Dispatch<ACTIONS>;
};
