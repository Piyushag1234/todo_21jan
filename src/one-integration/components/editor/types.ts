import { EditorTheme } from './constants';

export interface CodeBlockProps {
  code: string;
  language: string;
  onCodeChange?: (value?: string) => void;
  className?: string;
  theme?: EditorTheme;
}
