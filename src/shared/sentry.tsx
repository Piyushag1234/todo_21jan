import React from 'react';
import { FullPageError } from '@cleartax/mtsg-ui';
import { Scope } from '@sentry/react';

export const REMOTE = 'clear-data-viewer-remote';

export const beforeCapture = (scope: Scope): Scope => {
  scope.setTag('remote', REMOTE);
  scope.setTag('page_crash', 'true');
  return scope;
};

export const Fallback: React.FC = () => (
  <FullPageError
    btnText='Refresh'
    redirectClickHandler={() => {
      window.location.reload();
    }}
  />
);
