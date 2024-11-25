import { ButtonProps, NoDataPresentProps, TCallbacks } from '../../types';

interface NodataButtonProps extends Omit<ButtonProps, 'onClickCallbackKey'> {
  onClickCallbackKey?: string;
  onClickCallback?: () => void;
}

export interface NoDataProps extends Omit<NoDataPresentProps, 'primaryButton' | 'secondaryButton'> {
  interactionCallbacks?: TCallbacks;
  primaryButton?: NodataButtonProps;
  secondaryButton?: NodataButtonProps;
  classNames?: string;
}
