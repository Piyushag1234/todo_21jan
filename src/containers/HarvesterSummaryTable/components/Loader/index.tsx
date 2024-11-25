import React, { memo } from 'react';

import { Body, Spinner, SpinnerSize, Stack, StackDirection } from '@cleartax/mint';

const Loader: React.FC = () => {
  return (
    <Stack direction={StackDirection.TopDown} className='w-full h-full justify-center items-center'>
      <Spinner size={SpinnerSize.DEFAULT} />
      <Body text='Loading. Please wait.' size='md' />
    </Stack>
  );
};

export default memo(Loader);

Loader.displayName = 'Loader';
