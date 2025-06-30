import { DataViewerCustomRender } from '@/recons/data-viewer/types';
import { ActionProcessPayloadActionTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';

// types
export const getCustomColumnOrchestrator = (
  renderer: (
    info: unknown,
    cb?: (val: unknown, actionType: ActionProcessPayloadActionTypeEnum | string) => void,
  ) => React.ReactNode,
  reconViewsColumns: string[],
  cb?: (
    info: unknown,
    actionType: ActionProcessPayloadActionTypeEnum | string,
    isAction?: boolean,
    isCell?: boolean,
  ) => void,
): DataViewerCustomRender => {
  const CustomRenderer = (info: unknown) => renderer(info, cb);

  return (reconViewsColumns || []).reduce(
    (acc: Record<string, ((info: unknown) => React.ReactNode) | undefined>, column) => {
      acc[column] = CustomRenderer;
      return acc;
    },
    {},
  ) as Record<string, (info: unknown) => React.ReactNode>;
};
