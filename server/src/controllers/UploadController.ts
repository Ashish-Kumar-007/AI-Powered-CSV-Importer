import { Request, Response } from 'express';
import fs from 'fs';
import csv from 'csv-parser';
import { LeadProcessingService } from '../services/LeadProcessingService';
import { GeminiExtractionStrategy } from '../services/ai/GeminiExtractionStrategy';
import { LeadRepository } from '../repositories/LeadRepository';

// Setup Strategy & Service (In a real app, this would be injected via a DI container)
const aiStrategy = new GeminiExtractionStrategy();
const repository = new LeadRepository();
const processingService = new LeadProcessingService(aiStrategy, repository);

const BATCH_SIZE = 10;

export const uploadCsv = async (req: Request, res: Response): Promise<void> => {
  if (!req.file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }

  const filePath = req.file.path;
  const records: any[] = [];

  try {
    // 1. Read and parse CSV
    await new Promise((resolve, reject) => {
      fs.createReadStream(filePath)
        .pipe(csv())
        .on('data', (data) => records.push(data))
        .on('end', resolve)
        .on('error', reject);
    });

    // 2. Process in batches
    let totalImported = 0;
    let totalSkipped = 0;
    const allImported: any[] = [];
    const allSkipped: any[] = [];

    for (let i = 0; i < records.length; i += BATCH_SIZE) {
      const batch = records.slice(i, i + BATCH_SIZE);
      const result = await processingService.processBatch(batch);
      
      totalImported += result.totalImported;
      totalSkipped += result.totalSkipped;
      allImported.push(...result.imported);
      allSkipped.push(...result.skipped);
    }

    // 3. Clean up the uploaded file
    fs.unlinkSync(filePath);

    // 4. Return the result
    res.json({
      success: true,
      totalImported,
      totalSkipped,
      imported: allImported,
      skipped: allSkipped,
    });
  } catch (error: any) {
    console.error('Error processing CSV:', error);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    res.status(500).json({ error: error.message || 'Internal Server Error' });
  }
};
