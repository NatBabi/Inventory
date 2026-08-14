import { useState } from 'react';
import * as XLSX from 'xlsx';
import { FileUpload } from './components/FileUpload';
import { DataTable } from './components/DataTable';
import { FileSpreadsheet, Trash2, AlertCircle } from 'lucide-react';
import './index.css';

function App() {
  const [data, setData] = useState<any[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = (file: File) => {
    setError(null);
    setFileName(file.name);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Assume first sheet
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
        
        if (jsonData.length > 0) {
          setData(jsonData);
          const cols = Object.keys(jsonData[0] as object);
          setColumns(cols);
        } else {
          setError('The uploaded file is empty.');
          setData([]);
          setColumns([]);
        }
      } catch (err) {
        console.error(err);
        setError('Failed to parse the file. Please ensure it is a valid Excel or CSV file.');
      }
    };
    
    reader.onerror = () => {
      setError('Failed to read the file.');
    };

    reader.readAsArrayBuffer(file);
  };

  const handleClear = () => {
    setData([]);
    setColumns([]);
    setFileName(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-12 px-4 sm:px-8">
      <header className="mb-12 text-center animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center justify-center gap-3 mb-3">
          <FileSpreadsheet size={40} className="text-emerald-500" />
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            ExcelFlow
          </h1>
        </div>
        <p className="text-lg text-slate-400 font-medium">Visualize your data instantly.</p>
      </header>

      <main className="w-full max-w-6xl flex flex-col flex-1 animate-in fade-in duration-700 delay-150 fill-mode-both">
        {!fileName ? (
          <div className="flex-1 flex items-center justify-center">
            <FileUpload onFileUpload={handleFileUpload} />
          </div>
        ) : (
          <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 border-b border-slate-800 bg-slate-900/50 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20 shadow-inner">
                  <FileSpreadsheet size={20} className="text-emerald-500" />
                </div>
                <span className="font-semibold text-slate-200 text-lg tracking-tight">{fileName}</span>
              </div>
              <button 
                className="flex items-center gap-2 text-slate-400 hover:text-white hover:bg-red-500/20 hover:border-red-500/30 px-4 py-2.5 rounded-lg border border-transparent transition-all text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500" 
                onClick={handleClear}
                aria-label="Clear Data"
              >
                <Trash2 size={16} />
                Clear Data
              </button>
            </div>
            <DataTable data={data} columns={columns} />
          </div>
        )}
        
        {error && (
          <div className="fixed bottom-6 right-6 flex items-center gap-3 bg-red-500 text-white px-6 py-4 rounded-lg shadow-xl shadow-red-500/20 animate-in slide-in-from-bottom-5 fade-in duration-300 z-50">
            <AlertCircle size={20} />
            <p className="font-medium">{error}</p>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
