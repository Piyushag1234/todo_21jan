import Editor, { MonacoDiffEditor } from '@monaco-editor/react';
import { File } from '../../utils/file-tree';
import { useRef } from 'react';
import React from 'react';

const extensionsToLanguages: { [key: string]: string } = {
  js: 'javascript',
  ts: 'typescript',
  jsx: 'javascript',
  tsx: 'typescript',
  html: 'html',
  css: 'css',
  json: 'json',
  md: 'markdown',
  py: 'python',
  java: 'java',
  rb: 'ruby',
  php: 'php',
  go: 'go',
  rs: 'rust',
  sql: 'sql',
  swift: 'swift',
  c: 'c',
  cpp: 'cpp',
  cs: 'csharp',
  scala: 'scala',
  sh: 'shell',
  yaml: 'yaml',
  xml: 'xml',
  dockerfile: 'dockerfile',
  makefile: 'makefile',
  properties: 'properties',
  perl: 'perl',
  perl6: 'perl6',
};

export const Code = ({ selectedFile }: { selectedFile: File | undefined }) => {
  const editorRef = useRef(null);

  function handleEditorDidMount(editor: MonacoDiffEditor) {
    editorRef.current = editor;
  }

  if (!selectedFile) return null;

  const code = selectedFile.data;
  const language = extensionsToLanguages[selectedFile.name.split('.').pop() || 'javascript'];
  if (code === undefined) return <div>File is empty</div>;

  return (
    <div>
      <Editor onMount={handleEditorDidMount} height={'100%'} language={language} value={code} />
    </div>
  );
};
