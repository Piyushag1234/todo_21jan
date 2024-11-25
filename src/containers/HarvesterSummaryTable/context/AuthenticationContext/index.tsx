import React, { createContext, useContext } from 'react';

import { AuthenticationContextProps, AuthenticationContextState } from './types';

const AuthenticationContext = createContext<AuthenticationContextState>({
  workspaceId: '',
  orgId: '',
  userId: '',
  mode: '',
  productName: '',
  businessHierarchyNodeIdList: [],
  businessHierarchyNodeType: '',
  businessNodeIdentifiersList: [],
  t: (_key, fallback) => fallback,
} as AuthenticationContextState);

const AuthenticationProvider: React.FC<AuthenticationContextProps> = React.memo(({ children, ...props }) => {
  return <AuthenticationContext.Provider value={props}>{children}</AuthenticationContext.Provider>;
});

export const useAuthenticationContext = (): AuthenticationContextState => {
  const context = useContext(AuthenticationContext);
  if (context === undefined) {
    throw new Error('Please use useAuthenticationContext inside AuthenticationProvider');
  }

  return context;
};

export default AuthenticationProvider;
AuthenticationProvider.displayName = 'AuthenticationProvider';
