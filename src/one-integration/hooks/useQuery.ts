import qs, { ParsedQs } from 'qs';
import { useLocation } from 'react-router-dom';

interface QueryParams {
  query: ParsedQs;
  pathname: string;
  state: unknown;
  search: string;
  newQuery: (queries: { [key: string]: string }) => string;
  newReplaceQuery: (queries: { [key: string]: string }) => string;
}

export const useQuery = (): QueryParams => {
  const { search, pathname, state } = useLocation();
  const parsedQuery = qs.parse(search, { ignoreQueryPrefix: true });
  const newQuery = (queries: { [key: string]: string }) => qs.stringify({ ...parsedQuery, ...queries });
  const newReplaceQuery = (queries: { [key: string]: string }) => qs.stringify({ ...queries });
  return { query: parsedQuery, pathname, state, search, newQuery, newReplaceQuery };
};
