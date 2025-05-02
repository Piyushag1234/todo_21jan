import React from 'react';
import { CodeEditorContextProvider } from 'one-integration/pages/code/state';
import CodeEditor from './Editor';
import Controls from 'one-integration/components/Controls';

export default function CodeEditorContainer() {
  return (
    <CodeEditorContextProvider>
      <Controls />
      <CodeEditor />
    </CodeEditorContextProvider>
  );
}
