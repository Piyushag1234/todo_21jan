import React from 'react';

// packages
import cx from 'classnames';
import get from 'lodash/get';

// components
import { ellipsis, If, moneyConversion, Tag, Text, Unless } from '@cleartax/mint';

// constants
import {
  GL_RECON_APPLICABLE_RECONS_MAPPER,
  GL_RECON_TYPE_MAPPER,
  NON_MONEY_NUMERIC_COLS,
} from '@/components/GLReconConfig/renderer/constants';

// types
import { DataBrowserCustomRenderer } from '@/components/GLReconConfig/types';

// styles
import * as Styles from '@/components/GLReconConfig/renderer/Renderer.module.scss';

export const getCustomRenderer = (
  renderer: (info: any, cb?: (actionType: string, info: any) => void) => React.ReactNode,
  columnList?: string[],
  cb?: (actionType: string, info: any) => void,
): DataBrowserCustomRenderer | undefined => {
  if (!columnList) return undefined;
  const CustomRenderer = (info: any) => renderer(info, cb);
  return (columnList || []).reduce((acc: Record<string, ((info: any) => React.ReactNode) | undefined>, column) => {
    acc[column] = CustomRenderer;
    return acc;
  }, {}) as Record<string, (info: any) => React.ReactNode>;
};

export const glReconConfigCustomRenderer: {
  document: (info: any, cb?: (actionType: string, info: any) => void) => React.ReactNode;
} = {
  document(info, cb) {
    const columnId = get(info, 'column.id') as unknown as string;
    const cellValue = get(info, 'getValue', () => '')();
    const hasLongText = cellValue?.length > 20;
    const isValueNumeric = typeof cellValue === 'number';
    const isNonMoneyValue = NON_MONEY_NUMERIC_COLS.includes(columnId);
    const displayValue = isValueNumeric && !isNonMoneyValue ? moneyConversion(cellValue) : cellValue;
    const glReconTypeMappedValue = GL_RECON_TYPE_MAPPER[cellValue as keyof typeof GL_RECON_TYPE_MAPPER];
    const getApplicableReconsMappedValues = (glReconApplicableRecons: string[] | null) => {
      return glReconApplicableRecons?.map((applicableRecon) => {
        return (
          GL_RECON_APPLICABLE_RECONS_MAPPER[applicableRecon as keyof typeof GL_RECON_APPLICABLE_RECONS_MAPPER] ?? {
            value: applicableRecon,
            tagVariant: 'primary',
          }
        );
      });
    };

    const CELL_CLASSES = cx({
      [Styles?.['document-cell']]: true,
      [Styles?.['numeric']]: isValueNumeric && !isNonMoneyValue,
    });

    if (columnId === 'gl_type') {
      return (
        <Text size='xsmall' className={`${CELL_CLASSES}`} colorClass='text-gray-800'>
          {glReconTypeMappedValue?.value || displayValue}
        </Text>
      );
    }

    if (columnId === 'applicable_recons') {
      return (
        <div className={`${CELL_CLASSES}`}>
          <If condition={Array.isArray(cellValue)}>
            {getApplicableReconsMappedValues(cellValue as unknown as string[])?.map((applicableRecon, index) => (
              <Tag
                size='sm'
                variant={applicableRecon.tagVariant as any}
                className={Styles['applicable-recon-tag']}
                key={index}
              >
                {applicableRecon?.value}
              </Tag>
            ))}
          </If>
          <Unless condition={Array.isArray(cellValue)}>
            <Text size='xsmall' className={`${CELL_CLASSES}`}>
              {cellValue || '-'}
            </Text>
          </Unless>
        </div>
      );
    }

    return hasLongText ? (
      <div title={cellValue} className={CELL_CLASSES}>
        {ellipsis(displayValue, 20)}
      </div>
    ) : (
      <div className={CELL_CLASSES}>{displayValue || '-'}</div>
    );
  },
};
