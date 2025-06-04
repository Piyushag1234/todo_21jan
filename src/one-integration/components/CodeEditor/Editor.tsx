import { Explorer } from 'one-integration/components/Explorer';
import { Code } from 'one-integration/components/editor/code';

import { useCodeEditorContext } from 'one-integration/pages/code/state';
import { EDITOR_ACTIONS } from 'one-integration/pages/code/state/action';

import * as EditorStyles from './styles.module.scss';
import { useFilesFromObjectStore } from 'one-integration/utils';
import React from 'react';

export default function Editor() {
  const {
    state: { root, selectedFile },
    dispatch,
  } = useCodeEditorContext();

  useFilesFromObjectStore(
    {
      xErpInstanceId: '23',
      xWorkspaceId: '9a085827-d48a-4ed7-a05c-1f8c48c46664',
    },
    (root) => {
      dispatch({
        type: EDITOR_ACTIONS.SET_ROOT_DIR,
        root: root,
      });
    },
  );

  return (
    <div className={EditorStyles['editor-container']}>
      <Explorer
        rootDirectory={root}
        selectedFile={selectedFile}
        onSelect={(file) => {
          if (file) {
            dispatch({
              type: EDITOR_ACTIONS.SET_SELECTED_FILE,
              selectedFile: file,
            });
          }
        }}
      />
      <Code selectedFile={selectedFile} />
    </div>
  );
}
