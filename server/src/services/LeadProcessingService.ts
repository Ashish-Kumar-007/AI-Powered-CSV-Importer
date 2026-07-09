import { AiExtractionStrategy } from '../interfaces/AiExtractionStrategy';
import { LeadRepository } from '../repositories/LeadRepository';

export class LeadProcessingService {
  private strategy: AiExtractionStrategy;
  private repository: LeadRepository;

  constructor(strategy: AiExtractionStrategy, repository: LeadRepository) {
    this.strategy = strategy;
    this.repository = repository;
  }

  async processBatch(csvRecords: any[]) {
    // 1. Send batch to AI strategy for extraction
    const extractionResult = await this.strategy.extractRecords(csvRecords);
    const { records, skipped } = extractionResult;
    
    const importedRecords = [];

    // 2. Save extracted records to database
    for (const record of records) {
      try {
        const savedLead = await this.repository.saveParsedLead(record);
        importedRecords.push(savedLead);
      } catch (err) {
        console.error('Error saving record to database:', err);
        // If DB save fails, we might want to consider it skipped.
        skipped.push({ ...record, _error: 'Failed to save to database' });
      }
    }

    // 3. Return summary
    return {
      imported: importedRecords,
      skipped,
      totalImported: importedRecords.length,
      totalSkipped: skipped.length,
    };
  }
}
