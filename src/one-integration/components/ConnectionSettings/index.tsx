import React from 'react';
// components
import ConnectionSettingSideBar from './components/ConnectionSettingSideBar';
import ConnectionSettingsDashboard from './components/ConnectionSettingsDashboard';
// styles
import * as Styles from './ConnectionSettings.module.scss';

const ConnectionSettings: React.FC = () => {
  return (
    <main className={Styles['main-content']}>
      <aside className={Styles['side-bar']}>
        <ConnectionSettingSideBar />
      </aside>
      <ConnectionSettingsDashboard />
    </main>
  );
};

export default ConnectionSettings;
