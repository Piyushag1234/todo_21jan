/**
 *
 * @param date {string} - date string YYYY-MM-DD
 * @returns {string} - date string in ISO format
 */
export const getDateISOFormatted = (date: string) => {
  return new Date(date).toISOString();
};
