import { FilterInterface } from 'components/Filter/types';
import { ActionsProps } from 'containers/ClearDataBrowser/components/Actions/types';

export interface HeaderProps {
  filterProps: FilterProps;
  actionProps: ActionsProps;
  tableDataLoaded: boolean;
  customTimeComponent?: React.ReactNode;
  baseFilters?: FilterInterface[];
}

export interface FilterProps {
  showTableFilter?: boolean;
  showAppliedFilters?: boolean;
  onFilterClick: () => void;
}
