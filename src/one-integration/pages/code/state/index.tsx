import React, { useContext, createContext, useReducer, PropsWithChildren } from 'react';
import { codeEditorReducer, initialEditorState } from './reducer';
import { CodeEditorContextType } from './type';

export const CodeEditorContext = createContext<CodeEditorContextType>({
  state: initialEditorState,
  dispatch: () => null,
});

export const useCodeEditorContext = () => {
  const context = useContext(CodeEditorContext);
  if (!context) {
    throw new Error('useCodeEditorContext must be used within a CodeEditorContextProvider');
  }
  return context;
};

export const CodeEditorContextProvider: React.FC<PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(codeEditorReducer, initialEditorState);
  return <CodeEditorContext.Provider value={{ state, dispatch }}>{children}</CodeEditorContext.Provider>;
};
