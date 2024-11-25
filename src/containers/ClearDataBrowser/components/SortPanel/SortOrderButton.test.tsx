import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { SortOrderButton } from './SortOrderButton';

// Mock the icon components
jest.mock('./constants', () => ({
  SORT_ASCENDING_ICON: (props: React.HTMLAttributes<HTMLDivElement>) => (
    <div data-testid='SORT_ASCENDING_ICON' {...props} />
  ),
  SORT_DESCENDING_ICON: (props: React.HTMLAttributes<HTMLDivElement>) => (
    <div data-testid='SORT_DESCENDING_ICON' {...props} />
  ),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('SortOrderButton', () => {
  it('renders correctly with ascending order', () => {
    const onSortChangeMock = jest.fn();
    render(<SortOrderButton desc={false} index={0} onSortChange={onSortChangeMock} />);

    // Check if the button displays "Ascending"
    expect(screen.getByText('Ascending')).toBeInTheDocument();

    // Check if the ascending icon is present
    expect(screen.getByRole('button')).toContainElement(screen.getByTestId('sort-asc-icon-0'));
  });

  it('renders correctly with descending order', () => {
    const onSortChangeMock = jest.fn();
    render(<SortOrderButton desc={true} index={0} onSortChange={onSortChangeMock} />);

    // Check if the button displays "Descending"
    expect(screen.getByText('Descending')).toBeInTheDocument();

    // Check if the descending icon is present
    expect(screen.getByRole('button')).toContainElement(screen.getByTestId('sort-desc-icon-0'));
  });

  it('calls onSortChange when clicked', () => {
    const onSortChangeMock = jest.fn();
    render(<SortOrderButton desc={false} onSortChange={onSortChangeMock} index={1} />);

    fireEvent.click(screen.getByRole('button'));

    // Check if the mock function is called
    expect(onSortChangeMock).toHaveBeenCalledTimes(1);
  });
});
