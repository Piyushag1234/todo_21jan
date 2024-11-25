import { FitlerStateType } from '@cleartax/mint/lib/types/FilterSidebar/types';

import { TCallbacks } from '../../types';

export interface SummaryTableProps {
  showSelection?: boolean;
  interactionCallbacks?: TCallbacks;
  initialFilterState?: FitlerStateType;
}
