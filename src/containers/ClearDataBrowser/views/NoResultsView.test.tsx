import React from 'react';
import { render } from '@testing-library/react';
import NoResultsView from './NoResultsView';

jest.mock('@cleartax/icons', () => ({
  NoReconcilliationIcon: jest.fn(() => <div>NoReconcilliationIcon</div>),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('NoResultsView', () => {
  it('should render NoReconcilliationIcon', () => {
    const { getByText } = render(<NoResultsView />);
    expect(getByText('NoReconcilliationIcon')).toBeInTheDocument();
  });

  it('should render heading text', () => {
    const { getByText } = render(<NoResultsView />);
    expect(getByText('No Results Found')).toBeInTheDocument();
  });

  it('should render subheading text', () => {
    const { getByText } = render(<NoResultsView />);
    expect(getByText('Please try a different search term.')).toBeInTheDocument();
  });
});
