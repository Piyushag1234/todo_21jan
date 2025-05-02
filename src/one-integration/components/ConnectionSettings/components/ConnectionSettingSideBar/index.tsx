import React, { useEffect } from 'react';
import classNames from 'classnames';
import get from 'lodash/get';
// components
import { Label, Stack, StackDirection, Text } from '@cleartax/mint';
import { BriefcaseIcon } from '@cleartax/icons';
// constants
import { MANAGE_SETTING_TYPE } from './constants';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
import { useHistory } from 'react-router-dom';
// styles
import * as Styles from './ConnectionSettingSideBar.module.scss';

export const manageSettingsConfig = {
  [MANAGE_SETTING_TYPE.DATA_LOGS]: {
    text: 'Data Logs',
    icon: <BriefcaseIcon height='1.25rem' width='1.25rem' />,
  },
};

export const Configs = [MANAGE_SETTING_TYPE.DATA_LOGS];

const ConnectionSettingSideBar: React.FC = () => {
  const { query, newQuery } = useQuery();
  const history = useHistory();

  useEffect(() => {
    if (!get(query, 'settingType', '')) {
      history.push({
        search: newQuery({ settingType: MANAGE_SETTING_TYPE.DATA_LOGS }),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Stack direction={StackDirection.TopDown} className={Styles['side-bar-container']}>
      <Text className={Styles['title-text']}>Manage Connections</Text>
      <>
        {Configs.map((config) => {
          const { text, icon } = manageSettingsConfig[config];
          const isSelected = query.settingType === config;
          return (
            <Stack
              key={config}
              className={classNames({
                [`${Styles['setting-icon-text']}`]: !isSelected,
                [`${Styles['selected-icon-text']}`]: isSelected,
              })}
              direction={StackDirection.LeftToRight}
            >
              <div>{icon}</div>
              <Label
                className={classNames({
                  [`${Styles['selected-setting-label']}`]: isSelected,
                  [`${Styles['setting-label']}`]: !isSelected,
                })}
                text={text}
                size='sm'
                weight='semibold'
              />
            </Stack>
          );
        })}
      </>
    </Stack>
  );
};

export default ConnectionSettingSideBar;
