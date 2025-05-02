import { TFunction } from '@cleartax/mint';
import { ConnectionSettingsProps } from '../types';

export type ConnectionSettingsProviderProps = ConnectionSettingsProps;

export interface ConnectionSettingsContextType extends ConnectionSettingsProps {
  t: TFunction<'connectionSettings'>;
}
