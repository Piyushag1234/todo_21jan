import React from 'react';
import { Stack, StackDirection, Text } from '@cleartax/mtsg-ui';

import * as HeaderStyles from './HeaderStyles.module.scss';

const Header: React.FC<{ customComponent?: React.ReactNode }> = ({ customComponent }) => {
  return (
    <Stack direction={StackDirection.LeftToRight} className={HeaderStyles['header-container']}>
      <Stack direction={StackDirection.LeftToRight}>
        <Text size='small' bold='bold'>
          GL Stream
        </Text>
      </Stack>
      {customComponent}
    </Stack>
  );
};

export default React.memo(Header);
