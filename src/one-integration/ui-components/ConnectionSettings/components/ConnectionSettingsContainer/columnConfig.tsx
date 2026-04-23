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
      render(value, record) {
        return (
          <If condition={!!get(record, 'isHeaderRow')}>
            <Stack className={Styles['name-column']}>
              <ConnectionHeartIcon width='1.25rem' height='1.25rem' />
              <Text className={Styles['table-text']}>{value}</Text>
            </Stack>
          </If>
        );
      },
    },
    {
      title: t('INTEGRATION NAME', 'INTEGRATION NAME'),
      width: 200,
      align: 'left',
      dataIndex: 'integrationName',
      render(value, record) {
        return (
          <Unless condition={!!get(record, 'isHeaderRow')}>
            <Text className={Styles['table-text']}>{value || '-'}</Text>
          </Unless>
        );
      },
    },
    {
      title: t('IS ACTIVE', 'IS ACTIVE'),
      width: 200,
      align: 'left',
      dataIndex: 'active',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        return (
          <>
            <If condition={!isHeaderRow && value}>
              <Tag className='flex justify-center' fullWidth variant='success'>
                {t('ACTIVE', 'ACTIVE')}
              </Tag>
            </If>
            <If condition={!isHeaderRow && !value}>
              <Tag className='flex justify-center' fullWidth variant='critical'>
                {t('NOT ACTIVE', 'NOT ACTIVE')}
              </Tag>
            </If>
          </>
        );
      },
    },
    {
      title: t('STATUS', 'STATUS'),
      width: 200,
      align: 'left',
      dataIndex: 'pingConnectionEstablished',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        return (
          <>
            <If condition={isHeaderRow && value}>
              <Tag className='flex justify-center' fullWidth variant='success'>
                {t('LIVE', 'LIVE')}
              </Tag>
            </If>
            <If condition={isHeaderRow && !value}>
              <Tag className='flex justify-center' fullWidth variant='critical'>
                {t('NO CONNECTION', 'NO CONNECTION')}
              </Tag>
            </If>
          </>
        );
      },
    },
    {
      title: t('CONNECTED ON', 'CONNECTED ON'),
      width: 200,
      align: 'left',
      dataIndex: 'connectedOn',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const displayValue = isHeaderRow ? value : get(record, 'integrationCreatedAt');
        return (
          <If condition={!!displayValue}>
            <Text className={Styles['table-text']}>
              {moment.utc(displayValue).local().format('DD MMM ‘YY HH:mm:ss')}
            </Text>
          </If>
        );
      },
    },
    {
      title: t('LAST ACTIVITY', 'LAST ACTIVITY'),
      width: 200,
      align: 'left',
      dataIndex: 'lastConnectionTimestamp',
      render(value, record) {
        const isHeaderRow = !!get(record, 'isHeaderRow');
        const displayValue = isHeaderRow ? value : get(record, 'integrationUpdatedAt');
        return (
          <If condition={!!displayValue}>
            <Text className={Styles['table-text']}>
              {moment.utc(displayValue).local().format('DD MMM ‘YY HH:mm:ss')}
            </Text>
          </If>
        );
      },
    },
    {
      title: t('ACTIONS', 'ACTIONS'),
      dataIndex: 'erpInstanceId',
      width: 200,
      align: 'center',
      className: 'text-center',
      render(value, record, index) {
        return (
          <Unless condition={!!get(record, 'isHeaderRow')}>
            <Stack className={Styles['action-container']}>
              <Button hierarchy='text-primary' onClick={() => handleViewLogs(value, index, get(record, 'integrationId'))}>
                {t('Activity Logs', 'Activity Logs')}
              </Button>
            </Stack>
          </Unless>
        );
      },
    },
  ];
};
