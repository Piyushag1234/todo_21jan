import React from 'react';
// states
import { CreateConnectionsProvider } from './states';
// components
import CreateConnectionContainer from './components/CreateConnectionContainer';

const CreateConnections: React.FC = () => {
  return (
    <CreateConnectionsProvider>
      <CreateConnectionContainer />
    </CreateConnectionsProvider>
  );
};

export default CreateConnections;
