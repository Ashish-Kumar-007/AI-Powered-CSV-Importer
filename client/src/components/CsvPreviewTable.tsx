'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';

interface CsvPreviewTableProps {
  data: any[];
  fileName: string;
  onConfirm: () => void;
  isProcessing: boolean;
}

export function CsvPreviewTable({ data, fileName, onConfirm, isProcessing }: CsvPreviewTableProps) {
  if (data.length === 0) return null;

  const headers = Object.keys(data[0]);
  const previewData = data.slice(0, 100); // Preview max 100 rows

  return (
    <Card className="w-full mt-8 shadow-xl bg-white/50 backdrop-blur-md border-white/20 overflow-hidden fade-in">
      <CardHeader className="flex flex-row items-center justify-between border-b bg-white/50">
        <div>
          <CardTitle className="text-xl">Preview: {fileName}</CardTitle>
          <p className="text-sm text-gray-500 mt-1">Showing {previewData.length} of {data.length} rows</p>
        </div>
        <Button onClick={onConfirm} disabled={isProcessing} className="shadow-lg transition-transform hover:scale-105">
          {isProcessing ? (
            <>Processing AI Extraction...</>
          ) : (
            <>
              <Play className="w-4 h-4 mr-2" />
              Confirm Import
            </>
          )}
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-auto max-h-[500px] w-full custom-scrollbar relative">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50/90 backdrop-blur-md sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4 font-bold border-r border-gray-200">#</th>
                {headers.map((header) => (
                  <th key={header} className="px-6 py-4 font-bold border-r border-gray-200 whitespace-nowrap">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {previewData.map((row, idx) => (
                <tr key={idx} className="bg-white border-b hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-3 border-r border-gray-100 text-gray-400">{idx + 1}</td>
                  {headers.map((header) => (
                    <td key={header} className="px-6 py-3 border-r border-gray-100 whitespace-nowrap truncate max-w-[200px]" title={row[header]}>
                      {row[header]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
