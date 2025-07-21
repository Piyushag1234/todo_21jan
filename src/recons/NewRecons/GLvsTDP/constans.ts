export const GLvsTDPReconViewsColumns: {
  document: string[];
  summary: string[];
} = {
  document: [
    'document_number_GL',
    'document_number_TDP',
    'matching_status',
    'document_date_GL',
    'document_date_TDP',
    'tds_amount_GL',
    'tds_amount_TDP',
    'diff_tds_amount_(GL-TDP)',
    'fiscal_year_GL',
    'fiscal_year_TDP',
    'lineitem_count_TDP',
  ],
  summary: [
    'matching_status',
    'no_of_docs_gl',
    'tds_amount_gl',
    'no_of_docs_tdp',
    'no_of_lineitems_tdp',
    'tds_amount_tdp',
    'tds_amount_diff',
    'action',
  ],
};
