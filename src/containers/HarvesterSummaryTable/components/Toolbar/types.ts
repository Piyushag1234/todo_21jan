import { TCallbacks, TemplateActions } from 'containers/HarvesterSummaryTable/types';

export interface ToolbarProps {
  showSelection?: boolean;
  interactionCallbacks?: TCallbacks;
  actions: TemplateActions;
}
