import { render } from '@testing-library/react';
import { defaultRenderer, currencyRenderer, dateRenderer, timestampRenderer } from './customRenderers';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';

jest.mock('moment', () => {
  return jest.fn(() => ({
    format: jest.fn(() => 'formatted-timestamp'),
    year: jest.fn(() => 2021),
    month: jest.fn(() => 1),
    isValid: jest.fn(() => true),
  }));
});

// Mock the specific functions in the utils module
jest.mock('./utils', () => {
  const actualUtils = jest.requireActual('./utils');
  return {
    ...actualUtils,
    getDisplayValue: jest.fn(actualUtils.getDisplayValue),
    getFormattedDate: jest.fn(actualUtils.getFormattedDate),
    getEmptyValueDisplayText: jest.fn(actualUtils.getEmptyValueDisplayText),
    isCellEmpty: jest.fn(actualUtils.isCellEmpty),
    moneyRoundOff: jest.fn(actualUtils.moneyRoundOff),
  };
});
afterEach(() => {
  jest.clearAllMocks();
});

describe('customRenderers', () => {
  const mockInfo = {
    getValue: jest.fn(),
  };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('defaultRenderer should render empty value display text when cell is empty', () => {
    mockInfo.getValue.mockReturnValue(null);
    const { getByText } = render(
      defaultRenderer({ info: mockInfo, maxCharLength: 10, type: FieldConfigDataTypeEnum.String, wrapText: true }),
    );
    expect(getByText('-')).toBeInTheDocument();
  });

  it('defaultRenderer should render display value when cell is not empty', () => {
    mockInfo.getValue.mockReturnValue('test');
    const { getByText } = render(
      defaultRenderer({ info: mockInfo, maxCharLength: 10, type: FieldConfigDataTypeEnum.String, wrapText: true }),
    );
    expect(getByText('test')).toBeInTheDocument();
  });

  it('currencyRenderer should render rounded value', () => {
    mockInfo.getValue.mockReturnValue(123.456);
    const { getByText } = render(currencyRenderer(mockInfo, true));
    expect(getByText('123.46')).toBeInTheDocument();
  });

  it('dateRenderer should render formatted date', () => {
    mockInfo.getValue.mockReturnValue('2021-01-01');
    const { getByText } = render(dateRenderer(mockInfo, true));
    expect(getByText('formatted-timestamp')).toBeInTheDocument();
  });

  it('timestampRenderer should render formatted timestamp', () => {
    mockInfo.getValue.mockReturnValue('2021-01-01T00:00:00Z');
    const { getByText } = render(timestampRenderer(mockInfo, true));
    expect(getByText('formatted-timestamp')).toBeInTheDocument();
  });

  it('timestampRenderer should render empty cell text when value is null', () => {
    mockInfo.getValue.mockReturnValue(null);
    const { getByText } = render(timestampRenderer(mockInfo, true));
    expect(getByText('-')).toBeInTheDocument();
  });
});
