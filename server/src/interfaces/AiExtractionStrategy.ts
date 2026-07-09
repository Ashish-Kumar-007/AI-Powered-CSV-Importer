export interface ExtractionResult {
  records: any[];
  skipped: any[];
}

export interface AiExtractionStrategy {
  extractRecords(csvRecords: any[]): Promise<ExtractionResult>;
}
