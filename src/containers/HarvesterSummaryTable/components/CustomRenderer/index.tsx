import React, { memo, useEffect, useRef, useState } from 'react';

import { Tag, Button } from '@cleartax/mint';
import { tagVariant } from '@cleartax/mint/lib/types/Tag';

import * as Styles from './CustomRenderer.module.scss';
import {
  ButtonComponentProps,
  ColumnRenderProps,
  CustomRendererProps,
  CurrencyComponentProps,
  RenderComponentType,
  TagComponentProps,
} from './types';
import { moneyFormatter } from '../../../../utils/money';
import TablelTooltip from '../SummaryTable/TablelTooltip';

const DefaultCustomRenderer: React.FC<CustomRendererProps> = ({
  columnConfig,
  value,
  setRowRef,
  index,
  totalDataLength,
}) => {
  const rendererProps: ColumnRenderProps = columnConfig.rendererProps || {};
  const { setPaginationRef = false } = rendererProps;

  const paginationRefProps =
    setPaginationRef && index === totalDataLength - 10
      ? { 'custom-tag': 'BOTTOM', ref: (ele: HTMLElement | null) => setRowRef(ele, index === 0 ? true : false) }
      : {};

  const cellRef = useRef<HTMLDivElement>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  useEffect(() => {
    const cell = cellRef.current;
    if (cell?.scrollWidth && cell.clientWidth && cell?.scrollWidth > cell.clientWidth) {
      setIsOverflowing(true);
    }
  }, []);

  return (
    <>
      {isOverflowing ? (
        <TablelTooltip placement='top' variant='dark' tooltipText={value} offset={{ x: 3, y: -7 }}>
          <div
            ref={cellRef}
            {...paginationRefProps}
            className={`text-xs whitespace-nowrap overflow-hidden ${Styles['default-text']}`}
          >
            {value}
          </div>
        </TablelTooltip>
      ) : (
        <div
          ref={cellRef}
          {...paginationRefProps}
          className={`text-xs whitespace-nowrap overflow-hidden ${Styles['default-text']}`}
        >
          {value}
        </div>
      )}
    </>
  );
};

const CustomRenderer: React.FC<CustomRendererProps> = (props) => {
  const { columnConfig, value, interactionCallbacks, record, index, templateType, refetchData } = props;
  const rendererProps: ColumnRenderProps = columnConfig.rendererProps || {};
  const { renderComponent = '', componentProps, displayType } = rendererProps;

  const renderType = renderComponent || displayType || columnConfig.displayType;

  switch (renderType) {
    case RenderComponentType.BUTTON:
      const callbackKey = (componentProps as ButtonComponentProps)?.callbackKey || '';
      const onClick = interactionCallbacks?.[callbackKey];
      return (
        <Button
          {...componentProps}
          onClick={(e) => (onClick ? onClick({ record, index, templateType, refetchData }, e) : undefined)}
        >
          {value}
        </Button>
      );
    case RenderComponentType.TAG:
      const tagVariantValue = ((componentProps as TagComponentProps)?.variantMapping[value] || 'default') as tagVariant;
      return <Tag variant={tagVariantValue}>{value}</Tag>;

    case RenderComponentType.CURRENCY:
      const { currencyID, locales } = (componentProps as CurrencyComponentProps) || {};
      return (
        <div className={`text-xs ${Styles['money-text']}`}>
          {moneyFormatter({ value: parseFloat(value) }, currencyID, locales)}
        </div>
      );
    default:
      return <DefaultCustomRenderer {...props} />;
  }
};

export default memo(CustomRenderer);

CustomRenderer.displayName = 'CustomRenderer';
