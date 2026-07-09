import { AiExtractionStrategy, ExtractionResult } from '../../interfaces/AiExtractionStrategy';
import { GoogleGenAI } from '@google/genai';

export class GeminiExtractionStrategy implements AiExtractionStrategy {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
  }

  async extractRecords(csvRecords: any[]): Promise<ExtractionResult> {
    if (!csvRecords || csvRecords.length === 0) {
      return { records: [], skipped: [] };
    }

    const prompt = `
You are an expert CRM data extraction AI. You will be provided with a JSON array of raw records from a CSV file.
Your task is to parse each record and map the fields into the defined CRM schema.

CRM Fields required:
- created_at: Lead creation date (must be convertible by new Date(created_at) in JS)
- name: Lead name
- email: Primary email (Use the first email if multiple exist)
- country_code: Country code
- mobile_without_country_code: Mobile number (Use the first mobile if multiple exist)
- company: Company name
- city: City
- state: State
- country: Country
- lead_owner: Lead owner
- crm_status: Allowed values ONLY: 'GOOD_LEAD_FOLLOW_UP', 'DID_NOT_CONNECT', 'BAD_LEAD', 'SALE_DONE'.
- crm_note: Remarks, follow-ups, additional comments. Append any extra phone numbers or extra emails here.
- data_source: Allowed values ONLY: 'leads_on_demand', 'meridian_tower', 'eden_park', 'varah_swamy', 'sarjapur_plots'. If none match confidently, leave blank.
- possession_time: Property possession time
- description: Additional description
- tags: Array of strings for any descriptive tags (e.g., 'VIP', 'Urgent') deduced from notes.

CRITICAL RULES:
1. If a record contains NEITHER 'email' NOR 'mobile_without_country_code', set a flag "_skip" to true in the output object.
2. Return ONLY a valid JSON array of objects, with no markdown formatting. The output must be directly parseable by JSON.parse().
3. Do not introduce unintended line breaks. Escape necessary line breaks with \\n.
4. If a field is not found or cannot be deduced, omit it or set it to null/empty string.

Raw records to parse:
${JSON.stringify(csvRecords, null, 2)}
`;

    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });

      let rawOutput = response.text || '[]';
      // Clean up markdown block if AI adds it
      rawOutput = rawOutput.replace(/```json/g, '').replace(/```/g, '').trim();

      const parsedData = JSON.parse(rawOutput);

      const records: any[] = [];
      const skipped: any[] = [];

      parsedData.forEach((item: any) => {
        if (item._skip || (!item.email && !item.mobile_without_country_code)) {
          skipped.push(item);
        } else {
          // Remove _skip flag before returning
          delete item._skip;
          records.push(item);
        }
      });

      return { records, skipped };
    } catch (error) {
      console.error('Error during Gemini extraction:', error);
      throw new Error('Failed to extract records using AI');
    }
  }
}
