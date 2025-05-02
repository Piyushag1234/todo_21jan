/**
 * Regular expression for email validation
 */
export const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
export const emailRegexString = '^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$';

/**
 * Regular expression for version validation
 */
export const versionRegex = /^(\d+\.)?(\d+\.)?(\*|\d+)$/;
export const versionRegexString = '^[0-9]+(\\.[0-9]+)*$';

/**
 * Regular expression for IP validation
 * @example
 */
export const ipRegex = /^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
export const ipRegexString = '^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?).){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$';

/**
 * Regular expression for Hostname validation
 */
export const hostNameRegex = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
export const hostNameRegexString = '^([a-z0-9]+(-[a-z0-9]+)*\\.)+[a-z]{2,}$';

/**
 * Regular expression for Hostname and IP validation
 */
export const hostNameAndIpRegex =
  /^(?:([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,})$|^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/i;
export const hostNameAndIpRegexString =
  '^(?:([a-z0-9]+(-[a-z0-9]+)*\\.)+[a-z]{2,})$|^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$';

/**
 * Regular expression for Number validation
 */
export const numberRegex = /^[0-9]*$/;
export const numberRegexString = '^[0-9]*$';
