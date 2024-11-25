import React from 'react';
export type InfiniteScrollProps = {
  children?: React.ReactElement;
  onTopOrBottomVisible: (isTop: boolean) => void;
  loadOnMount: boolean;
  bottomEle?: HTMLElement;
  topEle?: HTMLElement;
  intersectionThreshold?: number;
};
