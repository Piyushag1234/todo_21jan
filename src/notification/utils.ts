import { NotificationType } from './types';

export const getNotificationTypeByActivityStatus = (type: NotificationType): NotificationType => {
  switch (type) {
    case NotificationType.SUCCESS:
      return NotificationType.SUCCESS;
    case NotificationType.FAILED:
    case NotificationType.FAILURE:
      return NotificationType.FAILURE;
    case NotificationType.IN_PROGRESS:
    case NotificationType.PROCESSING:
    case NotificationType.CREATED:
      return NotificationType.IN_PROGRESS;
    default:
      return NotificationType.SUCCESS;
  }
};
export const tryParseJSON = (jsonString: string): Record<string, any> => {
  if (jsonString) {
    try {
      const o = JSON.parse(jsonString);
      if (o && typeof o === 'object') {
        return o;
      }
    } catch (e) {
      console.log({ e });
    }
  }
  return {};
};
