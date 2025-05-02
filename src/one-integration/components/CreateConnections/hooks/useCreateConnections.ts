// hooks
import { useHistory } from 'react-router-dom';
import { useQuery } from 'one-integration/hooks/useQuery';
import { CreateConnectionStepsProps } from '../types';
// states

const useCreateConnections = () => {
  const history = useHistory();
  const { newQuery } = useQuery();

  const updateCreateConnectionStepDetails = (stepDetails: CreateConnectionStepsProps) => {
    const { stepName } = stepDetails;
    history.push({
      search: newQuery({ flow: stepName }),
    });
  };

  return {
    actions: {
      updateCreateConnectionStepDetails,
    },
  };
};

export default useCreateConnections;
