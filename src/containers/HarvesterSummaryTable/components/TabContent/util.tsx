export const GetDocCountValue = (valueToCheck: string, metricsCardsData: any[] | undefined): string => {
  const card = metricsCardsData?.find((card) => card?.rendererProps?.filterValues?.[0] === valueToCheck);

  return card?.thirdRowText || 'null';
};
