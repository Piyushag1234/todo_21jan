import React from 'react';
import { FullPageError } from '@cleartax/mtsg-ui';
import { Scope } from '@sentry/react';
import { getCountry } from '@/utils/common';
import { sentryConfig } from './config';
import get from 'lodash/get';
export const REMOTE = 'gl-stream-fe-remote';

export const beforeCapture = (scope: Scope): Scope => {
  const country = getCountry();
  const productUser = process.env.PRODUCT_USER || 'enterprise';

  const dsnId = get(sentryConfig, [country, productUser, 'dsnId']);

  scope.setTag('remote', REMOTE);
  scope.setTag('page_crash', 'true');
  scope.setTag('release_version', `ccc-gl-stream@${process.env.APP_VERSION}`);
  scope.setTag('dsnId', dsnId);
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
