import React from 'react';

import { Stack, Text, StackDirection } from '@cleartax/mint';

import * as Styles from './DocumentViewModal.module.scss';

import { HeaderProps } from './types';

const Header: React.FC<HeaderProps> = React.memo(({ subTitle, title }) => {
  return (
    <div className={Styles['header']}>
      <Stack direction={StackDirection.LeftToRight} className={Styles['heading']}>
        {title}
        <Text className={Styles['heading-subtext']}>{subTitle}</Text>
      </Stack>
    </div>
  );
});

Header.displayName = 'DocumentViewModalHeader';

export default Header;
