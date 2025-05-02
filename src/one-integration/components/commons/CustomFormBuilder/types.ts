import { FromBuilderGroupConfigType, FormBuilderFieldDataType } from '@cleartax/mtsg-ui';

export interface CustomFormBuilderProps {
  config: FromBuilderGroupConfigType[];
  children?: React.ReactNode;
  noSectionDivider?: boolean;
  actionText?: string;
  formData: {
    fieldData: FormBuilderFieldDataType[];
  };
  actionCallback?: () => void;
}
