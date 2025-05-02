export interface CustomTagFieldProps {
  filedValues: Map<string, boolean>;
  closable?: boolean;
  placeHolder?: string;
  onChange?: (val: string) => void;
  onAdd: (email: string, isValid: boolean) => void;
  onRemove?: (val: string) => void;
  checkValidation?: (val: string) => boolean;
}
