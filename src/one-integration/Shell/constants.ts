export enum ShellRoutes {
  LP1 = 'LP1',
  CONNECTIONS = 'CONNECTIONS',
  CREATE_CONNECTION = 'CREATE_CONNECTION',
  CODE_EDITOR = 'CODE_EDITOR',
  DATA_QUALITY = 'DATA_QUALITY',
}

export const ShellRoutesConfig = {
  [ShellRoutes.LP1]: '/one-integration',
  [ShellRoutes.CODE_EDITOR]: '/one-integration/code',
  [ShellRoutes.CONNECTIONS]: '/one-integration/connections',
  [ShellRoutes.CREATE_CONNECTION]: '/one-integration/create',
  [ShellRoutes.DATA_QUALITY]: '/one-integration/data-quality',
};
