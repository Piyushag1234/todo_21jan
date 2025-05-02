import { lazy } from 'react';
// constants
import { ShellRoutes, ShellRoutesConfig } from './constants';
// types
import { RouteConfig } from './types';
// components
const Editor = lazy(() => import('one-integration/components/CodeEditor'));
import CreateConnections from 'one-integration/components/CreateConnections';
import ConnectionSettings from 'one-integration/components/ConnectionSettings';
import DataQuality from 'one-integration/components/DataQuality';
import React from 'react';

export const AppRouteConfigs: RouteConfig[] = [
  {
    exact: true,
    name: ShellRoutes.CODE_EDITOR,
    path: ShellRoutesConfig[ShellRoutes.CODE_EDITOR],
    comp: <Editor />,
  },
  {
    exact: true,
    name: ShellRoutes.CONNECTIONS,
    path: ShellRoutesConfig[ShellRoutes.CONNECTIONS],
    comp: <ConnectionSettings />,
  },
  {
    exact: true,
    name: ShellRoutes.CREATE_CONNECTION,
    path: ShellRoutesConfig[ShellRoutes.CREATE_CONNECTION],
    comp: <CreateConnections />,
  },
  {
    exact: true,
    name: ShellRoutes.DATA_QUALITY,
    path: ShellRoutesConfig[ShellRoutes.DATA_QUALITY],
    comp: <DataQuality />,
  },
];
