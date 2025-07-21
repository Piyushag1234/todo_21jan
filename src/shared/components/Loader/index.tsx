import { Stack, StackDirection, Text } from '@cleartax/mtsg-ui';
import { FC, memo } from 'react';
import * as Styles from './styles.module.scss';
import { Spinner } from '@cleartax/mint';

const Loader: FC = () => {
  return (
    <Stack direction={StackDirection.TopDown} className={Styles['loader']}>
      <Spinner />
      <Text>Loading...</Text>
    </Stack>
  );
};

export default memo(Loader);
