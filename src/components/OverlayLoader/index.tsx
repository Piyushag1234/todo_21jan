import { If, Overlay } from '@cleartax/mint';
import LoadingState, { LoadingStateProps } from 'containers/ClearDataBrowser/views/Loading/LoadingState';
import React from 'react';
import * as OverlayLoaderStyles from './OverlayLoader.module.scss';
export interface OverlayLoaderProps extends LoadingStateProps {
  showOverlay: boolean;
}

export const OverlayLoader: React.FC<OverlayLoaderProps> = ({ showOverlay, ...loadingStateProps }) => {
  return (
    <If condition={showOverlay}>
      <Overlay wrapperClass={`${OverlayLoaderStyles['overlay']}`} contentClass={`${OverlayLoaderStyles['content']}`}>
        <LoadingState {...loadingStateProps} />
      </Overlay>
    </If>
  );
};
