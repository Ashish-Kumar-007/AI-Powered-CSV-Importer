'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, XCircle } from 'lucide-react';

interface ResultsTableProps {
  imported: any[];
  skipped: any[];
  totalImported: number;
  totalSkipped: number;
}

export function ResultsTable({ imported, skipped, totalImported, totalSkipped }: ResultsTableProps) {
  const allRecords = [...imported.map(r => ({ ...r, _status: 'imported' })), ...skipped.map(s => ({ ...s, _status: 'skipped' }))];

  return (
    <Card className="w-full mt-8 shadow-2xl bg-white/50 backdrop-blur-md border-white/20 overflow-hidden slide-up">
      <CardHeader className="border-b bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle className="text-2xl text-gray-800">Import Results</CardTitle>
            <p className="text-gray-500 mt-2">The AI has finished extracting and mapping your data.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center px-4 py-2 bg-green-100/50 text-green-700 rounded-lg border border-green-200">
              <CheckCircle2 className="w-5 h-5 mr-2" />
              <span className="font-bold text-lg mr-2">{totalImported}</span> Imported
            </div>
            <div className="flex items-center px-4 py-2 bg-red-100/50 text-red-700 rounded-lg border border-red-200">
              <XCircle className="w-5 h-5 mr-2" />
              <span className="font-bold text-lg mr-2">{totalSkipped}</span> Skipped
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-auto max-h-[600px] w-full custom-scrollbar relative">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100 backdrop-blur-md sticky top-0 z-10 shadow-sm">
              <tr>
                <th className="px-6 py-4 font-bold border-r border-gray-200">Status</th>
                <th className="px-6 py-4 font-bold border-r border-gray-200">Name</th>
                <th className="px-6 py-4 font-bold border-r border-gray-200">Email</th>
                <th className="px-6 py-4 font-bold border-r border-gray-200">Phone</th>
                <th className="px-6 py-4 font-bold border-r border-gray-200">CRM Status</th>
                <th className="px-6 py-4 font-bold border-r border-gray-200">Notes / Reason</th>
              </tr>
            </thead>
            <tbody>
              {allRecords.map((row, idx) => (
                <tr key={idx} className={`border-b transition-colors hover:bg-gray-50/50 ${row._status === 'skipped' ? 'bg-red-50/20' : 'bg-white'}`}>
                  <td className="px-6 py-4 border-r border-gray-100">
                    {row._status === 'imported' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Imported
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Skipped
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 border-r border-gray-100 whitespace-nowrap">{row.name || '-'}</td>
                  <td className="px-6 py-4 border-r border-gray-100 whitespace-nowrap">{row.email || '-'}</td>
                  <td className="px-6 py-4 border-r border-gray-100 whitespace-nowrap">{row.mobileWithoutCountryCode || row.mobile_without_country_code || '-'}</td>
                  <td className="px-6 py-4 border-r border-gray-100 whitespace-nowrap">
                    {row.crmStatus || row.crm_status ? (
                       <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-md text-xs">{row.crmStatus || row.crm_status}</span>
                    ) : '-'}
                  </td>
                  <td className="px-6 py-4 border-r border-gray-100 text-gray-500 max-w-[300px] truncate" title={row.crmNote || row.crm_note || row._error}>
                    {row._status === 'skipped' ? (row._error || 'Missing Email and Mobile') : (row.crmNote || row.crm_note || '-')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
