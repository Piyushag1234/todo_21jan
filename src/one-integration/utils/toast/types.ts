import { ReactNode } from 'react';

import { NotificationType } from '@cleartax/mtsg-ui';

export type ToastConfig = {
  header: ReactNode;
  content: ReactNode;
  footer?: ReactNode;
  duration: number;
  variant: NotificationType;
};
