import { Duration } from 'luxon';

export const calculateOffsetInMinutes = ({
  offsetValue,
  offsetUnit,
}: {
  offsetValue: string;
  offsetUnit: 'Days' | 'Hours' | 'Minutes';
}): number => {
  const value = parseFloat(offsetValue);

  const duration = Duration.fromObject({
    [offsetUnit.toLowerCase()]: value,
  });

  return duration.as('minutes');
};
