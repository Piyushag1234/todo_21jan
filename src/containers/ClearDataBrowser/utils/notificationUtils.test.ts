import { getNotificationTypeByActivityStatus } from './notificationUtils';
import { NotificationType } from 'containers/ClearDataBrowser/types/NotificationType';

describe('getNotificationTypeByActivityStatus', () => {
  it('should return SUCCESS when type is SUCCESS', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.SUCCESS);
    expect(result).toBe(NotificationType.SUCCESS);
  });

  it('should return FAILURE when type is FAILED', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.FAILED);
    expect(result).toBe(NotificationType.FAILURE);
  });

  it('should return FAILURE when type is FAILURE', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.FAILURE);
    expect(result).toBe(NotificationType.FAILURE);
  });

  it('should return IN_PROGRESS when type is IN_PROGRESS', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.IN_PROGRESS);
    expect(result).toBe(NotificationType.IN_PROGRESS);
  });

  it('should return IN_PROGRESS when type is PROCESSING', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.PROCESSING);
    expect(result).toBe(NotificationType.IN_PROGRESS);
  });

  it('should return IN_PROGRESS when type is CREATED', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.CREATED);
    expect(result).toBe(NotificationType.IN_PROGRESS);
  });

  it('should return SUCCESS as default for any unhandled type', () => {
    const result = getNotificationTypeByActivityStatus(NotificationType.INFO);
    expect(result).toBe(NotificationType.SUCCESS);
  });
});
