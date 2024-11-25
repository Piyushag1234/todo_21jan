import React, { useEffect, useRef } from 'react';

import { InfiniteScrollProps } from './types';

export const InfiniteScroll: React.FC<InfiniteScrollProps> = React.memo(
  ({ children, onTopOrBottomVisible, loadOnMount = true, bottomEle, topEle, intersectionThreshold = 0.4 }) => {
    const observer = useRef<IntersectionObserver>();
    const bottomEleRef = useRef<HTMLElement>();
    const topEleRef = useRef<HTMLElement>();
    const onTopOrBottomVisibleRef = useRef<InfiniteScrollProps['onTopOrBottomVisible']>(onTopOrBottomVisible);

    useEffect(() => {
      onTopOrBottomVisibleRef.current = onTopOrBottomVisible;
    }, [onTopOrBottomVisible]);

    useEffect(() => {
      if (loadOnMount) onTopOrBottomVisibleRef.current(false);

      if (!observer.current) {
        observer.current = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.intersectionRatio >= intersectionThreshold) {
                const isBottom = entry.target.getAttribute('custom-tag') == 'BOTTOM';

                onTopOrBottomVisibleRef.current(isBottom);
              }
            });
          },
          { threshold: intersectionThreshold },
        );
      }

      return () => {
        observer.current?.disconnect();
      };
    }, [intersectionThreshold, loadOnMount]);

    useEffect(() => {
      if (bottomEle && observer.current && bottomEleRef.current !== bottomEle) {
        if (bottomEleRef.current) observer.current?.unobserve(bottomEleRef.current);

        observer.current?.observe(bottomEle);
        bottomEleRef.current = bottomEle;
      }
      if (topEle && observer.current && topEleRef.current != topEle) {
        if (topEleRef.current) observer.current?.unobserve(topEleRef.current);
        observer.current?.observe(topEle);
        topEleRef.current = topEle;
      }
    }, [bottomEle, topEle]);

    return <>{children}</>;
  },
);

InfiniteScroll.displayName = 'InfiniteScroll';
