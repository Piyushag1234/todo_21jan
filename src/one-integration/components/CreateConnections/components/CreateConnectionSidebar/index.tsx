import React, { PropsWithChildren } from 'react';
// components
import { Grid, Stack, StackDirection } from '@cleartax/mint';
// types
import { CreateConnectionSideBarProps } from './types';
// styles
import * as Styles from './CreateConnectionSidebar.module.scss';

const CreateConnectionSideBar: React.FC<PropsWithChildren<CreateConnectionSideBarProps>> = ({ variant, children }) => {
  const gridSize = variant === 'large' ? 9 : 4;
  return (
    <Grid xs={gridSize} className={Styles['intro-container']}>
      <Stack direction={StackDirection.TopDown} className={Styles['inner-box']}>
        {children}
      </Stack>
    </Grid>
  );
};

export default CreateConnectionSideBar;
