import moment from 'moment';

export const getCustomFormattedTimeStamp = (timestamp: string) => {
  return moment.utc(timestamp).local().format('DD MMM ‘YY HH:mm:ss');
};
