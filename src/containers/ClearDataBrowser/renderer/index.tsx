import { defaultMaxCharLength, RendererType } from './types';
import { currencyRenderer, dateRenderer, defaultRenderer, timestampRenderer } from './customRenderers';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';

interface BaseRendererProps {
  type: FieldConfigDataTypeEnum;
  info: any;
  wrapText?: boolean;
  maxCharLength?: number;
}

export const getBaseRenderer = ({ type, info, wrapText, maxCharLength }: BaseRendererProps): JSX.Element | null => {
  switch (type) {
    case FieldConfigDataTypeEnum.Currency:
      return currencyRenderer(info, wrapText);
    case FieldConfigDataTypeEnum.Date:
      return dateRenderer(info, wrapText);
    case FieldConfigDataTypeEnum.Timestamp:
      return timestampRenderer(info, wrapText);
    default:
      return defaultRenderer({ info, maxCharLength: maxCharLength || defaultMaxCharLength, type, wrapText });
  }
};
