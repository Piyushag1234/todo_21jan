import React from 'react';

// components
import { Stack, StackDirection, Button, Text } from '@cleartax/mint';
import { ArrowLeftIcon, PlusCircleDuotoneIcon } from '@cleartax/icons';

// types
import { ActivityLogsTableHeaderProps } from '@/components/ActivityLogs/types';

// styles
import * as Styles from './ActivityLogsTableHeader.module.scss';

const ActivityLogsTableHeader: React.FC<ActivityLogsTableHeaderProps> = ({ onBack, onCreateActivity }) => (
  <Stack direction={StackDirection.LeftToRight} className={Styles['activity-logs-table-header']}>
    <Stack direction={StackDirection.TopDown}>
      <Stack direction={StackDirection.LeftToRight} className={Styles['header-back-button']} onClick={onBack}>
        <ArrowLeftIcon width={18} height={18} />
        <Text size='small' colorClass='text-gray-700' className={Styles['header-back-button-text']}>
          Back to connections
        </Text>
      </Stack>
      <Text size='large'>Activity Log</Text>
    </Stack>
    <Button hierarchy='filled-primary' size='md' iconLeft={<PlusCircleDuotoneIcon />} onClick={onCreateActivity}>
      Create new activity
    </Button>
  </Stack>
);

export default ActivityLogsTableHeader;
