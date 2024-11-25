import index from './index';
import { createFilterConfig } from './filterUtils';
import { useDownload } from '../hooks/useDownload';
import { getFormattedDate } from '../renderer/utils';
import { getNotificationTypeByActivityStatus } from './notificationUtils';

// Mock the implementations of the imported functions and hooks
jest.mock('./filterUtils', () => ({
  createFilterConfig: jest.fn(),
}));

jest.mock('../hooks/useDownload', () => ({
  useDownload: jest.fn(),
}));

jest.mock('../renderer/utils', () => ({
  getFormattedDate: jest.fn(),
}));

jest.mock('./notificationUtils', () => ({
  getNotificationTypeByActivityStatus: jest.fn(),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('index module', () => {
  it('should export createFilterConfig', () => {
    expect(index.createFilterConfig).toBe(createFilterConfig);
  });

  it('should export useDownload', () => {
    expect(index.useDownload).toBe(useDownload);
  });

  it('should export getFormattedDate', () => {
    expect(index.getFormattedDate).toBe(getFormattedDate);
  });

  it('should export getNotificationTypeByActivityStatus', () => {
    expect(index.getNotificationTypeByActivityStatus).toBe(getNotificationTypeByActivityStatus);
  });
});
