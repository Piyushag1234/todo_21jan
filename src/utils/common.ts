import { FilterTypes, FitlerStateType } from '@cleartax/mint';
import { Country } from '@cleartax/ui-repo';
import { startCase } from 'lodash';
import { DateTime } from 'luxon';

export const getCountry = (): Country => (process.env.COUNTRY || Country.in) as Country;

export const getOrgIdFromStorage = (): string => {
  return sessionStorage.getItem('orgId') || '';
};

export const getWorkspaceIdFromStorage = (): string => {
  return sessionStorage.getItem('workspaceId') || '';
};

export const getUserIdFromStorage = (): string => {
  return sessionStorage.getItem('userId') || '';
};

export const getFormattedDate = (value: string, endOfDayTime: boolean): string => {
  const inputDate = DateTime.fromFormat(value, 'dd/MM/yyyy');
  if (endOfDayTime) {
    return inputDate.endOf('day').toISO({ includeOffset: false }) || '';
  } else {
    return inputDate.startOf('day').toISO({ includeOffset: false }) || '';
  }
};

export const getUrlObject = (url: string): { viewPageId: string; pathname: string } => {
  const urlObj = new URL(url);
  const searchParams = urlObj.searchParams;
  const viewPageId = searchParams?.get('viewPageId');
  const pathname = urlObj?.pathname;
  return { viewPageId: viewPageId || '', pathname: pathname || '' };
};

// export const getDocumentTitleFromRoute = ({ pathname, search }: { pathname: string; search: string }): string => {
//   const getIdentifierFromPathName = () => {
//     if (new URLSearchParams(search).has('viewPageId')) {
//       const regex = new RegExp('[?&]' + 'viewPageId' + '=([^&#]*)');
//       const matched = search.match(regex)?.[1] || '';
//       const transformedMatched = matched?.split('_')?.join(' ').toLowerCase();
//       return startCase(transformedMatched);
//     }

//     const identifier = pathname.split('/')?.[3] || '';
//     const transformedIdentifier = identifier?.split('-')?.join(' ');
//     return startCase(transformedIdentifier);
//   };

//   const currentInsightsRisk = pathname.split('/')?.[2] || '';
//   const transformedCurrentInsightsRisk = currentInsightsRisk?.split('-')?.join(' ');

//   if (pathname.endsWith('/clear-insights') || pathname.endsWith('/clear-insights/')) {
//     return 'Risk Insights';
//   } else {
//     return `Risk Insights - ${startCase(transformedCurrentInsightsRisk)} ${
//       getIdentifierFromPathName() ? `- ${getIdentifierFromPathName()} Page` : ''
//     }
// `;
//   }
// };

export interface HeaderTimePayloadType {
  value: string;
  identifier: string;
}

export const getYearFilterPayload = ({ value, identifier }: HeaderTimePayloadType): FitlerStateType => {
  return {
    [identifier]: {
      filterType: FilterTypes.DATE,
      value: value,
      source: '',
    },
  };
};

export const getQuarterFilterPayload = ({ value, identifier }: HeaderTimePayloadType): FitlerStateType => {
  return {
    [identifier]: {
      filterType: FilterTypes.SEARCH,
      value: value,
      source: '',
    },
  };
};

export interface HeaderYearQuarterParamType {
  year?: HeaderTimePayloadType;
  quarter?: HeaderTimePayloadType;
}

export const getHeaderYearQuarterFilter = ({ year, quarter }: HeaderYearQuarterParamType): FitlerStateType => {
  let filter: FitlerStateType = {};
  if (!year?.value || !quarter?.value) return {};
  if (year?.value) {
    filter = {
      ...filter,
      ...getYearFilterPayload(year),
    };
  }
  if (year?.value) {
    filter = {
      ...filter,
      ...getQuarterFilterPayload(quarter),
    };
  }
  return filter;
};
