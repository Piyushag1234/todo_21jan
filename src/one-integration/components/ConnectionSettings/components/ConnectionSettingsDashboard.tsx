import React from 'react';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
// components
import DataLogs from './DataLogs';
// constants
import { MANAGE_SETTING_TYPE } from 'one-integration/components/ConnectionSettings/components/ConnectionSettingSideBar/constants';

const ConnectionSettingsDashboard: React.FC = () => {
  const { query } = useQuery();
  switch (query.settingType) {
    case MANAGE_SETTING_TYPE.DATA_LOGS:
      return <DataLogs />;
    default:
      return null;
  }
};

export default ConnectionSettingsDashboard;
