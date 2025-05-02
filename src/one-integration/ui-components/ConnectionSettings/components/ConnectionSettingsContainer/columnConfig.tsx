import React from 'react';
import moment from 'moment';
import get from 'lodash/get';
// components
import {
  Button,
  // Checkbox,
  If,
  MaxColumnProps,
  Stack,
  Tag,
  Text,
  Unless,
} from '@cleartax/mint';
import { ConnectionHeartIcon } from '@cleartax/icons';
// types
import { ConnectionColumnConfigProps, ConnectionConfigProps } from '../../types';
// styles
import * as Styles from './ConnectionSettingsContainer.module.scss';

export const getConnectionsTableConfig = ({
  handleViewConnection,
  handleViewLogs,
  // handleChange,
  // isAllSelected,
  // handleSelectAll,
  t,
}: ConnectionColumnConfigProps): MaxColumnProps<ConnectionConfigProps>[] => {
  return [
    {
      title: t('CONNECTION NAME', 'CONNECTION NAME'),
      width: 400,
      align: 'left',
      dataIndex: 'erpName',
      render(value) {
        return (
          <Stack className={Styles['name-column']}>
            <ConnectionHeartIcon width='1.25rem' height='1.25rem' />
            <Text className={Styles['table-text']}>{value}</Text>
          </Stack>
        );
      },
    },
    {
      title: t('STATUS', 'STATUS'),
      width: 200,
      align: 'left',
      dataIndex: 'pingConnectionEstablished',
      render(value) {
        return (
          <>
            <If condition={value}>
              <Tag className='flex justify-center' fullWidth variant='success'>
                {t('LIVE', 'LIVE')}
              </Tag>
            </If>
            <Unless condition={value}>
              <Tag className='flex justify-center' fullWidth variant='critical'>
                {t('NO CONNECTION', 'NO CONNECTION')}
              </Tag>
            </Unless>
          </>
        );
      },
    },
    {
      title: t('CONNECTED ON', 'CONNECTED ON'),
      width: 200,
      align: 'left',
      dataIndex: 'connectedOn',
      render(value) {
        return moment.utc(value).local().format('DD MMM ‘YY HH:mm:ss');
      },
    },
    {
      title: t('LAST ACTIVITY', 'LAST ACTIVITY'),
      width: 200,
      align: 'left',
      dataIndex: 'lastConnectionTimestamp',
      render(value) {
        return !!value ? moment.utc(value).local().format('DD MMM ‘YY HH:mm:ss') : '';
      },
    },
    {
      title: t('ACTIONS', 'ACTIONS'),
      dataIndex: 'erpInstanceId',
      width: 200,
      align: 'center',
      className: 'text-center',
      render(value, record) {
        return (
          <Stack className={Styles['action-container']}>
            <Button hierarchy='text-primary' onClick={() => handleViewConnection(value)}>
              {t('View', 'View')}
            </Button>
            <If condition={get(record, 'pingConnectionEstablished', false)}>
              <Button hierarchy='text-primary' onClick={() => handleViewLogs(value)}>
                {t('Logs', 'Logs')}
              </Button>
            </If>
          </Stack>
        );
      },
    },
  ];
};
