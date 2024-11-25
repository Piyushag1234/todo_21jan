import { useLocation } from 'react-router-dom';
import qs, { ParsedQs } from 'qs';

interface QueryParams {
  query: ParsedQs;
  pathname: string;
  state: unknown;
  search: string;
  localStorageKey: string;
  newQuery: (queries: { [key: string]: string }) => string;
  newReplaceQuery: (queries: { [key: string]: string }) => string;
}

export const useQuery = (): QueryParams => {
  const { search, pathname, state } = useLocation();
  const parsedQuery = qs.parse(search, { ignoreQueryPrefix: true });
  const newQuery = (queries: { [key: string]: string }) => qs.stringify({ ...parsedQuery, ...queries });
  const newReplaceQuery = (queries: { [key: string]: string }) => qs.stringify({ ...queries });
  const localStorageKey = (parsedQuery?.key as string) || '';
  return {
    query: parsedQuery,
    pathname,
    state,
    search,
    newQuery,
    newReplaceQuery,
    localStorageKey,
  };
};
