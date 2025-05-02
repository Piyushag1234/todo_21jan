export interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export interface FormLabelProps {
  title: string;
  subTitle?: string;
  isRequiredType?: boolean;
}
