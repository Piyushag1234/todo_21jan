import { DocumentSummaryResponseDTO } from 'clients/clear-harvester/models/document-summary-response-dto';

export interface ReportDataContextProps {
  summaryReportData: DocumentSummaryResponseDTO[];
  setSummaryReportData: React.Dispatch<React.SetStateAction<DocumentSummaryResponseDTO[]>>;
  pageNumber: number;
  onLoadMoreData: (isTop: boolean) => void;
  selectedRecords: Map<string, DocumentSummaryResponseDTO>;
  areAllRecordsSelected: boolean;
  onRowSelectionChange: (record: DocumentSummaryResponseDTO) => void;
  toggleAllSelection: () => void;
  clearRowSelection: () => void;
}
