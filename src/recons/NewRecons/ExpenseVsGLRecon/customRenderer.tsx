import React from 'react';
import cx from 'classnames';
import { get } from 'lodash';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

// styles
import * as DocumentStyles from '@/recons/GlStreamStyles/ViewStyles/Document.module.scss';
import * as SummaryStyles from '@/recons/GlStreamStyles/ViewStyles/Summary.module.scss';

// components
import { Button, If, moneyConversion } from '@cleartax/mint';
import { ActionProcessPayloadActionTypeEnum } from '@cleartax/clear-recon-ui-core/dist/clients/recon-ultimatum';

const getFormattedDateValueForDateColumns = (fieldValue: string | number) => {
  if (ClearDataBrowserUtils?.getFormattedDate) {
    return ClearDataBrowserUtils?.getFormattedDate(fieldValue);
  }
  return fieldValue;
};

// Note Not for all date Columns. Only for DataTYpe ==='DATE'
const isDateColumn = (columnId: string) => {
  return ['document_date_PR', 'document_date_GL', 'document_date_SR', 'document_date_TDP'].includes(columnId);
};

export const ExpGLvsPRReconViewCustomRenderers: {
  summary: (
    info: any,
    cb?: (
      val: unknown,
      actionType: ActionProcessPayloadActionTypeEnum | string,
      isAction?: boolean,
      isCell?: boolean,
    ) => void,
  ) => React.ReactNode;
  document: (
    info: any,
    cb?: (
      val: unknown,
      actionType: ActionProcessPayloadActionTypeEnum | string,
      isAction?: boolean,
      isCell?: boolean,
    ) => void,
  ) => React.ReactNode;
} = {
  document(info, cb) {
    const columnId = get(info, 'column.id');
    const cellValue = get(info, 'getValue')();
    const isValueNumeric = typeof cellValue === 'number';
    let displayValue = isValueNumeric ? moneyConversion(cellValue) : cellValue;
    if (isDateColumn(columnId)) {
      displayValue = getFormattedDateValueForDateColumns(cellValue);
    }
    const CELL_CLASSES = cx({
      [DocumentStyles['document-cell']]: true,
      [DocumentStyles['numeric']]: isValueNumeric,
      [DocumentStyles['gl-col']]: columnId === 'document_number_GL',
      [DocumentStyles['pr-col']]: columnId === 'document_number_PR',
      [DocumentStyles['pointer']]:
        ['document_number_GL', 'document_number_PR', 'document_number_ad_GL', 'document_number_mad_GL'].includes(
          columnId,
        ) && !!cellValue,
      [DocumentStyles['underline']]:
        ['document_number_GL', 'document_number_PR', 'document_number_ad_GL', 'document_number_mad_GL'].includes(
          columnId,
        ) && !!cellValue,
      [SummaryStyles['numeric']]: isValueNumeric,
    });

    const handleCellClick = () => {
      cb && cb(info, '');
    };

    return (
      <div onClick={handleCellClick} className={CELL_CLASSES}>
        {displayValue || '-'}
      </div>
    );
  },
  summary(info, cb) {
    const parent = get(info, 'row.original._parent');
    const columnId = get(info, 'column.id');
    const cellValue = get(info, 'getValue')();
    const isValueNumeric = typeof cellValue === 'number';
    const matchingStatusCellValue = get(info, 'row.original.matching_status');

    // matching status
    const isMatched = matchingStatusCellValue === 'Exact Match';
    const isMismatched = matchingStatusCellValue === 'Mismatch';
    const isMissing = `${matchingStatusCellValue}`?.includes('Missing in');
    const isTotal = matchingStatusCellValue === 'Total';

    const glDocs1 = get(info, 'row.original.no_of_docs_gl_ad') || 0;
    const glDocs2 = get(info, 'row.original.no_of_docs_gl_mad') || 0;
    const glDocs = glDocs1 || glDocs2;
    const prDocs = get(info, 'row.original.no_of_docs_pr') || 0;
    const noDocsPresent = glDocs === 0 && prDocs === 0;
    const isActionColumn = columnId === 'action';

    const CELL_CLASSES = cx({
      [SummaryStyles['summary-cell']]: true,
      [SummaryStyles['matched-cell']]: isMatched,
      [SummaryStyles['mismatched-cell']]: isMismatched,
      [SummaryStyles['missing-cell']]: isMissing,
      [SummaryStyles['missing-in-gl-cell']]: isMissing,
      [SummaryStyles['missing-in-pr-cell']]: isMissing,
      [SummaryStyles['total']]: isTotal,
      [SummaryStyles['numeric']]: isValueNumeric,
      // [SummaryStyles['pointer']]: isTotal && totalCellPRorGL,
      [SummaryStyles['action-cell-disable']]: isActionColumn && noDocsPresent,
      [SummaryStyles['cell-child']]: columnId === 'matching_status' && !!parent,
      [SummaryStyles['action-cell']]: isActionColumn,
    });

    const handleActionClick = (actionType: string) => {
      if (noDocsPresent) return;
      return () => {
        cb && cb(info, actionType, false, true);
      };
    };

    const handleCellClick = () => {
      cb && cb(info, '', false, true);
    };

    if (columnId === 'action') {
      return (
        <div className={CELL_CLASSES}>
          <If condition={!!cellValue}>
            <Button
              noMargin
              enableDebounce
              disabled={noDocsPresent}
              hierarchy='text-primary'
              className={SummaryStyles['view-button']}
              onClick={handleActionClick('ROUTE_TO_DOCUMENT_VIEW')}
            >
              View
            </Button>
          </If>
        </div>
      );
    }

    const displayValue = isValueNumeric ? moneyConversion(cellValue) : cellValue;

    // if (totalCellPRorGL && isTotal) {
    //   return (
    //     <div className={CELL_CLASSES} onClick={handleCellClick}>
    //       {displayValue}
    //     </div>
    //   );
    // }

    return (
      <div className={CELL_CLASSES} onClick={handleCellClick}>
        {displayValue}
      </div>
    );
  },
};
