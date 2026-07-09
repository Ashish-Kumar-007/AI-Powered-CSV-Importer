'use client';

import React, { useState, useRef, ChangeEvent, DragEvent } from 'react';
import Papa from 'papaparse';
import { UploadCloud, File, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface CsvUploaderProps {
  onDataParsed: (data: any[], file: File) => void;
}

export function CsvUploader({ onDataParsed }: CsvUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    setError(null);
    if (!file) return;

    if (file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
      setError('Please upload a valid CSV file.');
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          console.warn('CSV parsing errors:', results.errors);
        }
        onDataParsed(results.data, file);
      },
      error: (error) => {
        setError(error.message);
      },
    });
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFile(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  };

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto shadow-xl bg-white/50 backdrop-blur-md border-white/20">
      <CardContent className="p-8">
        <div
          className={`border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300 ease-in-out cursor-pointer ${
            isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-gray-300 hover:border-primary hover:bg-gray-50'
          }`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            type="file"
            accept=".csv"
            className="hidden"
            ref={fileInputRef}
            onChange={onChange}
          />
          <UploadCloud className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-gray-400'}`} />
          <h3 className="text-xl font-semibold mb-2 text-gray-800">
            Drag & Drop your CSV file here
          </h3>
          <p className="text-gray-500 mb-6">or click to browse from your computer</p>
          <Button variant="outline" className="pointer-events-none">
            <File className="w-4 h-4 mr-2" />
            Select File
          </Button>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-50 text-red-600 rounded-lg flex items-center">
            <AlertCircle className="w-5 h-5 mr-2" />
            {error}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
