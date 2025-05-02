import { ReactElement } from 'react';
import { ShellRoutes } from './constants';

export interface RouteConfig {
  exact?: boolean;
  name: ShellRoutes;
  path: string;
  comp?: ReactElement;
}
