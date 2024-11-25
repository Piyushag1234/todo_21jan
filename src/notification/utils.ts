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
