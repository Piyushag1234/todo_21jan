import React from 'react';
import get from 'lodash/get';
// components
import CreateConnectionSteps from '../CreateConnectionSteps';
import { Stack } from '@cleartax/mint';
// hooks
import { useQuery } from 'one-integration/hooks/useQuery';
// constants
import { CreateConnectionStepEnum } from 'one-integration/components/CreateConnections/constants';
// styles
import * as Styles from './CreateConnectionContainer.module.scss';

const CreateConnectionContainer: React.FC = () => {
  const { query } = useQuery();
  return (
    <Stack className={Styles['full-screen-container']}>
      <CreateConnectionSteps stepName={get(query, 'flow', '') as CreateConnectionStepEnum} />
    </Stack>
  );
};

export default CreateConnectionContainer;
