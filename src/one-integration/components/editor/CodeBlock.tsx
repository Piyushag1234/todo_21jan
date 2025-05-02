import React from 'react';

// components
import Editor, { loader } from '@monaco-editor/react';

// constants
import { monacoEditorLoaderPath } from './constants';

// types
import { CodeBlockProps } from './types';

// initialize monaco editor
loader.config({ paths: { vs: monacoEditorLoaderPath } });

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language, onCodeChange, className, theme }) => {
  return (
    <Editor
      height='100%'
      language={language}
      value={code}
      theme={theme}
      className={className}
      onChange={onCodeChange}
    />
  );
};

export default CodeBlock;
