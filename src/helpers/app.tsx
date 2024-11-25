import React from 'react';
import { Router } from 'react-router-dom';
import { createMemoryHistory } from 'history';

// eslint-disable-next-line @typescript-eslint/explicit-function-return-type
export const renderInBrowserRouter = (render: (arg0: JSX.Element) => void, content: React.ReactNode) => {
  const history = createMemoryHistory();

  // render(<Router history={history}>{content}</Router>);
};
