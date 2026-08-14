import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, Inbox } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

interface DataTableProps {
  data: any[];
  columns: string[];
}

export const DataTable: React.FC<DataTableProps> = ({ data, columns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + F to focus global search (without Shift)
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // Cmd/Ctrl + Shift + F to toggle filters
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'f') {
        e.preventDefault();
        setShowFilters((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  if (!data || data.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400">
        <p>No data available to display.</p>
      </div>
    );
  }

  const handleColumnFilterChange = (column: string, value: string) => {
    setColumnFilters((prev) => ({
      ...prev,
      [column]: value,
    }));
  };

  // Filter data based on global search term AND column-specific filters
  const filteredData = data.filter((row) => {
    const matchesGlobal = columns.some((col) =>
      String(row[col] || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    
    const matchesColumns = columns.every((col) => {
      const filterValue = columnFilters[col];
      if (!filterValue) return true;
      return String(row[col] || '')
        .toLowerCase()
        .includes(filterValue.toLowerCase());
    });

    return matchesGlobal && matchesColumns;
  });

  return (
    <div className="flex flex-col w-full bg-slate-900">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border-b border-slate-700 bg-slate-800 gap-4">
        <div className="relative w-full sm:w-[300px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search all data... (Cmd/Ctrl+F)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 text-slate-200 py-2.5 pl-10 pr-4 rounded-lg outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-400 shadow-sm"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 w-full sm:w-auto">
          <button 
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all w-full sm:w-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800 ${showFilters ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-500 hover:border-emerald-500' : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600 shadow-sm'}`}
            title="Cmd/Ctrl+Shift+F"
          >
            <Filter size={16} />
            {showFilters ? 'Hide Column Filters' : 'Show Column Filters'}
          </button>

          <div className="text-sm text-slate-400 text-center sm:text-right">
            Showing <span className="font-medium text-slate-300">{filteredData.length}</span> entries
          </div>
        </div>
      </div>

      <div className="w-full overflow-auto max-h-[60vh] custom-scrollbar">
        <Table>
          <TableHeader className="bg-slate-800/95 backdrop-blur supports-[backdrop-filter]:bg-slate-800/75 sticky top-0 z-10 shadow-sm border-b border-slate-700">
            <TableRow className="border-b-0 hover:bg-transparent">
              {columns.map((col, idx) => (
                <TableHead key={idx} className="h-auto py-3 text-slate-300 font-semibold uppercase tracking-wider text-xs border-r border-slate-700/50 last:border-r-0">
                  <div className="flex flex-col gap-3 min-w-[120px]">
                    <span className="truncate" title={col}>{col}</span>
                    {showFilters && (
                      <input
                        type="text"
                        placeholder={`Filter...`}
                        value={columnFilters[col] || ''}
                        onChange={(e) => handleColumnFilterChange(col, e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 text-slate-200 px-3 py-1.5 rounded-md text-xs outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 focus:bg-slate-900 transition-all font-normal placeholder:text-slate-400 shadow-inner"
                      />
                    )}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredData.length > 0 ? (
              filteredData.map((row, rowIdx) => (
                <TableRow key={rowIdx} className="border-b border-slate-800/50 hover:bg-slate-800/50 transition-colors group">
                  {columns.map((col, colIdx) => (
                    <TableCell key={colIdx} className="text-slate-300 py-3 border-r border-slate-800/30 last:border-r-0 group-hover:text-slate-100 transition-colors">
                      {row[col] !== undefined && row[col] !== null ? String(row[col]) : ''}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-64 text-center hover:bg-transparent">
                  <div className="flex flex-col items-center justify-center text-slate-400 animate-in fade-in zoom-in-95 duration-300">
                    <div className="p-4 bg-slate-800/50 rounded-full mb-4 ring-1 ring-slate-700/50 shadow-inner">
                      <Inbox size={40} className="text-slate-500" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-200">No results found</h3>
                    <p className="text-sm mt-1">We couldn't find anything matching your search criteria.</p>
                    <button 
                      onClick={() => {
                        setSearchTerm('');
                        setColumnFilters({});
                      }}
                      className="mt-6 px-5 py-2.5 bg-slate-800 border border-slate-700 text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 shadow-sm hover:shadow"
                    >
                      Clear all filters
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
