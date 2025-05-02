import React from 'react';
// components
import { InfoFillIcon } from '@cleartax/icons';
import { PageLayoutHeaders } from '@cleartax/mint';
// states
import { useConnectionSettingsContext } from '../states';

const ConnectionSettingsHeader: React.FC = () => {
  const { t } = useConnectionSettingsContext();
  return (
    <PageLayoutHeaders
      headerProps={{
        heading: {
          text: t('Connections', 'Connections'),
          icon: <InfoFillIcon />,
        },
        subHeading: t('Connect Clear to other tools to fetch data', 'Connect Clear to other tools to fetch data'),
      }}
    />
  );
};

export default ConnectionSettingsHeader;
