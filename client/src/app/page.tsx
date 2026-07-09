'use client';

import React, { useState } from 'react';
import { CsvUploader } from '@/components/CsvUploader';
import { CsvPreviewTable } from '@/components/CsvPreviewTable';
import { ResultsTable } from '@/components/ResultsTable';

export default function Home() {
  const [csvData, setCsvData] = useState<any[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [results, setResults] = useState<any | null>(null);

  const handleDataParsed = (data: any[], uploadedFile: File) => {
    setCsvData(data);
    setFile(uploadedFile);
    setResults(null);
  };

  const handleConfirmImport = async () => {
    if (!file) return;

    setIsProcessing(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Failed to upload and process CSV');
      }

      const data = await response.json();
      setResults(data);
      setCsvData([]); // Clear preview
    } catch (error) {
      console.error(error);
      alert('An error occurred during import.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen p-8 md:p-24 max-w-7xl mx-auto">
      <div className="text-center mb-12 slide-up">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
          Intelligent Lead Importer
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Upload any CSV format. Our AI will automatically identify, extract, and map CRM lead information.
        </p>
      </div>

      {!results && (
        <div className="slide-up" style={{ animationDelay: '0.1s' }}>
          <CsvUploader onDataParsed={handleDataParsed} />
        </div>
      )}

      {csvData.length > 0 && !results && file && (
        <CsvPreviewTable
          data={csvData}
          fileName={file.name}
          onConfirm={handleConfirmImport}
          isProcessing={isProcessing}
        />
      )}

      {results && (
        <ResultsTable
          imported={results.imported}
          skipped={results.skipped}
          totalImported={results.totalImported}
          totalSkipped={results.totalSkipped}
        />
      )}
    </main>
  );
}
