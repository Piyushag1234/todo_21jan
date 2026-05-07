import cx from 'classnames';
import get from 'lodash/get';
import React from 'react';
import ClearDataBrowserUtils from 'clear-data-viewer-remote/ClearDataBrowserUtils';

// icons
import { InfoIcon } from '@cleartax/icons';

// styles
import * as DocumentStyles from '../../GlStreamStyles/ViewStyles/Document.module.scss';
import * as SummaryStyles from '../../GlStreamStyles/ViewStyles/Summary.module.scss';

// components
import { Button, If, moneyConversion, ellipsis } from '@cleartax/mint';

// constants
import { IngestionErrorTooltip } from '@/recons/constants';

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

export const GLvsSRReconViewsColumns: {
  document: string[];
  summary: string[];
} = {
  document: [
    'document_number_GL',
    'document_number_SR',
    'matching_status',
    'sub_bucket',
    'document_date_GL',
    'document_date_SR',
    'total_tax_amount_GL',
    'total_tax_amount_SR',
    'diff_total_tax_amount_(GL-SR)',
    'IGST_amount_GL',
    'IGST_amount_SR',
    'diff_IGST_amount_(GL-SR)',
    'CGST_amount_GL',
    'CGST_amount_SR',
    'diff_CGST_amount_(GL-SR)',
    'SGST_amount_GL',
    'SGST_amount_SR',
    'diff_SGST_amount_(GL-SR)',
    'CESS_amount_GL',
    'CESS_amount_SR',
    'diff_CESS_amount_(GL-SR)',
    'fiscal_year_GL',
    'fiscal_year_SR',
    'gl_code',
    'gl_code_description',
    'amount_in_doc_currency',
    'included_in_recon',
    'item_text',
  ],
  summary: [
    'matching_status',
    'no_of_docs_gl',
    'tax_value_gl',
    'no_of_docs_sr',
    'tax_value_sr',
    'tax_value_diff',
    'action',
  ],
};

const HIGHLIGHT_COLUMNS = [
  'gl_code',
  'gl_code_description',
  'amount_in_doc_currency',
  'included_in_recon',
  'item_text',
];

export const GLvsSRCustomRenderer: {
  document: (info: any, cb?: (val: unknown) => void) => React.ReactNode;
  summary: (info: any, cb?: (val: unknown, isAction?: boolean, isCell?: boolean) => void) => React.ReactNode;
} = {
  document(info, cb) {
    const columnId = get(info, 'column.id');
    const cellValue = get(info, 'getValue')();
    const hasLongText = cellValue?.length > 20;
    const isValueNumeric = typeof cellValue === 'number';
    let displayValue = isValueNumeric ? moneyConversion(cellValue) : cellValue;
    if (isDateColumn(columnId)) {
      displayValue = getFormattedDateValueForDateColumns(cellValue);
    }
    const CELL_CLASSES = cx({
      [DocumentStyles['document-cell']]: true,
      [DocumentStyles['numeric']]: isValueNumeric,
      [DocumentStyles['gl-col']]: columnId === 'document_number_GL',
      [DocumentStyles['sr-col']]: columnId === 'document_number_SR',
      [DocumentStyles['pointer']]: ['document_number_GL', 'document_number_SR'].includes(columnId) && !!cellValue,
      [DocumentStyles['underline']]: ['document_number_GL', 'document_number_SR'].includes(columnId) && !!cellValue,
      [SummaryStyles['numeric']]: isValueNumeric,
      [DocumentStyles['document-cell-column-highlight']]: HIGHLIGHT_COLUMNS.includes(columnId),
    });
    const handleCellClick = () => {
      cb && cb(info);
    };

    if (HIGHLIGHT_COLUMNS.includes(columnId)) {
      return hasLongText ? (
        <div title={cellValue} className={CELL_CLASSES} onClick={handleCellClick}>
          {ellipsis(displayValue, 20)}
        </div>
      ) : (
        <div className={CELL_CLASSES} onClick={handleCellClick}>
          {displayValue || '-'}
        </div>
      );
    }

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
    const isIngestionError = matchingStatusCellValue === 'Ingestion Error';

    const totalCellSRorGL = columnId === 'no_of_docs_gl' || columnId === 'no_of_docs_sr';

    const glDocs = get(info, 'row.original.no_of_docs_gl') || 0;
    const srDocs = get(info, 'row.original.no_of_docs_sr') || 0;
    const noDocsPresent = glDocs === 0 && srDocs === 0;
    const isActionColumn = columnId === 'action';

    const CELL_CLASSES = cx({
      [SummaryStyles['summary-cell']]: true,
      [SummaryStyles['matched-cell']]: isMatched,
      [SummaryStyles['mismatched-cell']]: isMismatched,
      [SummaryStyles['missing-cell']]: isMissing,
      [SummaryStyles['missing-in-gl-cell']]: isMissing,
      [SummaryStyles['missing-in-sr-cell']]: isMissing,
      [SummaryStyles['total']]: isTotal,
      [SummaryStyles['numeric']]: isValueNumeric,
      // [SummaryStyles['pointer']]: isTotal && totalCellSRorGL,
      [SummaryStyles['action-cell-disable']]: isActionColumn && noDocsPresent,
      [SummaryStyles['cell-child']]: columnId === 'matching_status' && !!parent,
      [SummaryStyles['action-cell']]: isActionColumn,
    });

    const handleActionClick = () => {
      if (noDocsPresent) return;
      cb && cb(info, true, false);
    };

    const handleCellClick = () => {
      cb && cb(info, false, true);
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
              onClick={handleActionClick}
            >
              View
            </Button>
          </If>
        </div>
      );
    }

    const displayValue = isValueNumeric ? moneyConversion(cellValue) : cellValue;

    // if (totalCellSRorGL && isTotal) {
    //   return (
    //     <div className={CELL_CLASSES} onClick={handleCellClick}>
    //       {displayValue}
    //     </div>
    //   );
    // }

    if (columnId === 'matching_status' && isIngestionError) {
      return (
        <div className={CELL_CLASSES} onClick={handleCellClick}>
          {displayValue}
          <div className={SummaryStyles['info-icon-style']} title={IngestionErrorTooltip}>
            <InfoIcon width={16} height={16} />
          </div>
        </div>
      );
    }

    return (
      <div className={CELL_CLASSES} onClick={handleCellClick}>
        {displayValue}
      </div>
    );
  },
};
