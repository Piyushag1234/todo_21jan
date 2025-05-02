import React from 'react';
// import { withApp } from 'HOCs/withApp';
// components
import ConnectionSettingsHeader from './components/ConnectionSettingsHeader';
import ConnectionSettingsContainer from './components/ConnectionSettingsContainer';
// states
import { ConnectionSettingsProvider } from './states';
// types
import { ConnectionSettingsProps } from './types';
import { withApp } from '@cleartax/ui-repo';

const ConnectionSettingsComponent: React.FC<ConnectionSettingsProps> = (props) => {
  return (
    <ConnectionSettingsProvider {...props}>
      <ConnectionSettingsHeader />
      <ConnectionSettingsContainer />
    </ConnectionSettingsProvider>
  );
};

const ConnectionSettings = React.memo(withApp(ConnectionSettingsComponent));

export default ConnectionSettings;
