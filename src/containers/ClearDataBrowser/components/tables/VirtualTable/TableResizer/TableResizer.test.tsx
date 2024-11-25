import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import TableResizer from './TableResizer';
import { Header } from '@tanstack/react-table';

// Mock the Header object
const mockHeader = {
  column: {
    getCanResize: jest.fn(),
    resetSize: jest.fn(),
    getIsResizing: jest.fn(),
  },
  getResizeHandler: jest.fn(),
} as unknown as Header<unknown, unknown>;

describe('TableResizer', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render without crashing', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    expect(container).toBeInTheDocument();
  });

  it('should return null if column cannot resize', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(false);
    const { container } = render(<TableResizer header={mockHeader} />);
    expect(container.firstChild).toBeNull();
  });

  it('should render the resizer div if column can resize', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    expect(container.firstChild).not.toBeNull();
    expect(container.firstChild).toHaveAttribute('class');
  });

  it('should call resetSize on double click', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    const resizerDiv = container.firstChild;
    if (resizerDiv) {
      fireEvent.doubleClick(resizerDiv);
    }
    expect(mockHeader.column.resetSize).toHaveBeenCalled();
  });

  it('should call getResizeHandler on mouse down', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    const resizerDiv = container.firstChild;
    if (resizerDiv) {
      fireEvent.mouseDown(resizerDiv);
    }
    expect(mockHeader.getResizeHandler).toHaveBeenCalled();
  });

  it('should call getResizeHandler on touch start', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    const resizerDiv = container.firstChild;
    if (resizerDiv) {
      fireEvent.touchStart(resizerDiv);
    }
    expect(mockHeader.getResizeHandler).toHaveBeenCalled();
  });

  it('should apply the correct class when resizing', () => {
    (mockHeader.column.getCanResize as jest.Mock).mockReturnValue(true);
    (mockHeader.column.getIsResizing as jest.Mock).mockReturnValue(true);
    const { container } = render(<TableResizer header={mockHeader} />);
    const resizerDiv = container.firstChild;
    expect(resizerDiv).toHaveAttribute('class');
  });
});
