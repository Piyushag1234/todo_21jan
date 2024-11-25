import React from 'react';
import { render } from '@testing-library/react';
import LoadingState from './LoadingState';

describe('LoadingState', () => {
  it('should render Spinner', () => {
    const { container } = render(<LoadingState />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('should render default loading text', () => {
    const { getByText } = render(<LoadingState />);
    expect(getByText('Fetching Results')).toBeInTheDocument();
  });

  it('should render default loading subtext', () => {
    const { getByText } = render(<LoadingState />);
    expect(getByText('Please wait')).toBeInTheDocument();
  });

  it('should render custom loading text', () => {
    const { getByText } = render(<LoadingState loadingText='Loading Data' />);
    expect(getByText('Loading Data')).toBeInTheDocument();
  });

  it('should render custom loading subtext', () => {
    const { getByText } = render(<LoadingState loadingSubtext='This might take a while' />);
    expect(getByText('This might take a while')).toBeInTheDocument();
  });
});
