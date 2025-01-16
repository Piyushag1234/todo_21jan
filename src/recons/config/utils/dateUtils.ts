export const getDateFromReturnPeriod = (returnPeriod: string) => {
  const month = returnPeriod.slice(0, 2);
  const year = returnPeriod.slice(2);
  return `01/${month}/${year}`;
};
