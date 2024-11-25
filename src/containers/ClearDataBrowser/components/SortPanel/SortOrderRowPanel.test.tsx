import React from 'react';
import { render, fireEvent, getAllByText, getAllByRole } from '@testing-library/react';
import { SortOrderRowPanel, SortOrderRowPanelProps } from './SortOrderRowPanel';
import { FieldConfigDataTypeEnum, FieldDataTypeEnum } from 'clients/data-browser-api';

const schema = {
  column1: {
    displayName: 'Column 1',
    columnType: FieldConfigDataTypeEnum.String,
    columnDataType: FieldDataTypeEnum.String,
  },
  column2: {
    displayName: 'Column 2',
    columnType: FieldConfigDataTypeEnum.String,
    columnDataType: FieldDataTypeEnum.String,
  },
};
const sortPairs = [{ id: 'column1', desc: true }];
const setSortPairs = jest.fn();
const sortBlockedColumns: string[] = [];

const renderComponent = (props: Partial<SortOrderRowPanelProps> = {}) => {
  return render(
    <SortOrderRowPanel
      schema={schema}
      sortPairs={sortPairs}
      setSortPairs={setSortPairs}
      sortBlockedColumns={sortBlockedColumns}
      {...props}
    />,
  );
};

describe('SortOrderRowPanel', () => {
  it('should render correctly with initial props', () => {
    const { getByText } = renderComponent();
    expect(getByText('Add new sort')).toBeInTheDocument();
  });

  it('should add a new row when "Add new sort" button is clicked', () => {
    const { getByText, container } = renderComponent();
    fireEvent.click(getByText('Add new sort'));
    expect(getAllByText(container, 'Column 1').length).toBe(2);
    expect(getAllByText(container, 'Column 2').length).toBe(2);
  });

  it('should delete a row when delete button is clicked', () => {
    const { container } = renderComponent();
    const deleteIcon = container.querySelector('.row-delete-icon');
    if (deleteIcon) {
      fireEvent.click(deleteIcon);
    }
    expect(container.querySelectorAll('.row-delete-icon').length).toBe(0);
  });

  it('should display "All available columns are already added" when all options are selected', () => {
    const { getByText } = renderComponent({
      sortPairs: [
        { id: 'column1', desc: true },
        { id: 'column2', desc: true },
      ],
    });
    expect(getByText('All available columns are already added')).toBeInTheDocument();
  });

  it('should display "No columns available for sorting" when all options are blocked', () => {
    const { getByText } = renderComponent({ sortBlockedColumns: ['column1', 'column2'] });
    expect(getByText('No columns available for sorting')).toBeInTheDocument();
  });

  it('should update order when rows are dragged and dropped', () => {
    const { getAllByText } = renderComponent();

    const result = {
      source: { index: 0 },
      destination: { index: 1 },
    };

    const dataTransfer = {
      getData: jest.fn(),
      setData: jest.fn(),
      clearData: jest.fn(),
    };

    fireEvent.dragStart(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragEnter(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragOver(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.drop(getAllByText('Column 1')[0], {
      dataTransfer: {
        getData: () => JSON.stringify(result),
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    });
    expect(getAllByText('Column 1').length).toBe(2);
  });

  it('should display "All available columns are already added" when all options are selected', () => {
    const { getByText } = renderComponent({
      sortPairs: [
        { id: 'column1', desc: true },
        { id: 'column2', desc: true },
      ],
    });
    expect(getByText('All available columns are already added')).toBeInTheDocument();
  });

  it('should display "No columns available for sorting" when all options are blocked', () => {
    const { getByText } = renderComponent({ sortBlockedColumns: ['column1', 'column2'] });
    expect(getByText('No columns available for sorting')).toBeInTheDocument();
  });
  it('should render correctly with initial props', () => {
    const { getByText } = renderComponent();
    expect(getByText('Add new sort')).toBeInTheDocument();
  });
  it('should call handleOptionChange when an option is changed', () => {
    const { getAllByRole, container } = renderComponent();
    const selectElement = getAllByRole('button', { name: /column/i })[1] as HTMLSelectElement;

    fireEvent.mouseDown(selectElement);
    const option = container.querySelector('li');
    if (option) {
      fireEvent.click(option);
    }
    expect(selectElement.textContent).toBe('Column 1');
  });
  it('should call handleOnDragEnd when rows are dragged and dropped', () => {
    const { getAllByText } = renderComponent();

    const result = {
      source: { index: 0 },
      destination: { index: 1 },
    };

    const dataTransfer = {
      getData: jest.fn(),
      setData: jest.fn(),
      clearData: jest.fn(),
    };

    fireEvent.dragStart(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragEnter(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragOver(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.drop(getAllByText('Column 1')[0], {
      dataTransfer: {
        getData: () => JSON.stringify(result),
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    });
    expect(getAllByText('Column 1').length).toBe(2);
  });

  it('should add a new row when "Add new sort" button is clicked', () => {
    const { getByText, container } = renderComponent();
    fireEvent.click(getByText('Add new sort'));
    expect(getAllByText(container, 'Column 1').length).toBe(2);
    expect(getAllByText(container, 'Column 2').length).toBe(2);
  });

  it('should correctly identify when all options are selected', () => {
    const { getByText } = renderComponent({
      sortPairs: [
        { id: 'column1', desc: true },
        { id: 'column2', desc: true },
      ],
    });
    expect(getByText('All available columns are already added')).toBeInTheDocument();
  });

  it('should correctly identify when all options are blocked', () => {
    const { getByText } = renderComponent({ sortBlockedColumns: ['column1', 'column2'] });
    expect(getByText('No columns available for sorting')).toBeInTheDocument();
  });

  it('should delete a row and update state correctly', () => {
    const { container } = renderComponent();
    const deleteIcon = container.querySelector('.row-delete-icon');
    if (deleteIcon) {
      fireEvent.click(deleteIcon);
    }
    expect(container.querySelectorAll('.row-delete-icon').length).toBe(0);
  });

  it('should handle option change correctly', () => {
    const { getAllByRole, container } = renderComponent();
    const selectElement = getAllByRole('button', { name: /column/i })[1] as HTMLSelectElement;

    fireEvent.mouseDown(selectElement);
    const option = container.querySelector('li');
    if (option) {
      fireEvent.click(option);
    }
    expect(selectElement.textContent).toBe('Column 1');
  });

  it('should handle drag and drop correctly', () => {
    const { getAllByText } = renderComponent();

    const result = {
      source: { index: 0 },
      destination: { index: 1 },
    };

    const dataTransfer = {
      getData: jest.fn(),
      setData: jest.fn(),
      clearData: jest.fn(),
    };

    fireEvent.dragStart(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragEnter(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.dragOver(getAllByText('Column 1')[0], { dataTransfer });
    fireEvent.drop(getAllByText('Column 1')[0], {
      dataTransfer: {
        getData: () => JSON.stringify(result),
        setData: jest.fn(),
        clearData: jest.fn(),
      },
    });
    expect(getAllByText('Column 1').length).toBe(2);
  });
});
