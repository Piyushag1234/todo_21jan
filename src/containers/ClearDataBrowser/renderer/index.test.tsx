import React from 'react';
import { render } from '@testing-library/react';
import { getBaseRenderer } from './index';
import { FieldConfigDataTypeEnum } from 'clients/data-browser-api';
import { currencyRenderer, dateRenderer, defaultRenderer, timestampRenderer } from './customRenderers';

jest.mock('./customRenderers', () => ({
  currencyRenderer: jest.fn(() => <div>Currency Renderer</div>),
  dateRenderer: jest.fn(() => <div>Date Renderer</div>),
  defaultRenderer: jest.fn(() => <div>Default Renderer</div>),
  timestampRenderer: jest.fn(() => <div>Timestamp Renderer</div>),
}));
afterEach(() => {
  jest.clearAllMocks();
});

describe('getBaseRenderer', () => {
  const info = { value: 'test' };
  const wrapText = undefined;

  it('should render currencyRenderer for Currency type', () => {
    const { container } = render(
      getBaseRenderer({ type: FieldConfigDataTypeEnum.Currency, info }) as React.ReactElement,
    );
    expect(container.textContent).toBe('Currency Renderer');
    expect(currencyRenderer).toHaveBeenCalledWith(info, wrapText);
  });

  it('should render dateRenderer for Date type', () => {
    const { container } = render(getBaseRenderer({ type: FieldConfigDataTypeEnum.Date, info }) as React.ReactElement);
    expect(container.textContent).toBe('Date Renderer');
    expect(dateRenderer).toHaveBeenCalledWith(info, wrapText);
  });

  it('should render timestampRenderer for Timestamp type', () => {
    const { container } = render(
      getBaseRenderer({ type: FieldConfigDataTypeEnum.Timestamp, info }) as React.ReactElement,
    );
    expect(container.textContent).toBe('Timestamp Renderer');
    expect(timestampRenderer).toHaveBeenCalledWith(info, wrapText);
  });

  it('should render defaultRenderer for unknown type', () => {
    const { container } = render(
      getBaseRenderer({ type: FieldConfigDataTypeEnum.Unknown, info }) as React.ReactElement,
    );
    expect(container.textContent).toBe('Default Renderer');
    expect(defaultRenderer).toHaveBeenCalledWith({
      info,
      maxCharLength: 15,
      type: FieldConfigDataTypeEnum.Unknown,
      wrapText: wrapText,
    });
  });

  it('should pass wrapText and maxCharLength to the renderer', () => {
    const wrapText = true;
    const maxCharLength = 50;
    const renderer = getBaseRenderer({ type: FieldConfigDataTypeEnum.Currency, info, wrapText, maxCharLength });
    if (renderer) {
      render(renderer as React.ReactElement);
    }
    expect(currencyRenderer).toHaveBeenCalledWith(info, wrapText);
    const unknownRenderer = getBaseRenderer({
      type: FieldConfigDataTypeEnum.Unknown,
      info,
      wrapText,
      maxCharLength,
    });
    if (unknownRenderer) {
      render(unknownRenderer as React.ReactElement);
    }
    expect(defaultRenderer).toHaveBeenCalledWith({
      info,
      maxCharLength,
      type: FieldConfigDataTypeEnum.Unknown,
      wrapText,
    });
  });
});
