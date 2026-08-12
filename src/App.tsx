import { useState } from 'react';
import * as XLSX from 'xlsx';
import { FileUpload } from './components/FileUpload';
import { DataTable } from './components/DataTable';
import { FileSpreadsheet, Trash2 } from 'lucide-react';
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
          // Extract column headers from the first row object keys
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
    <div className="app-container">
      <header className="app-header">
        <div className="logo">
          <FileSpreadsheet size={32} className="logo-icon" />
          <h1>ExcelFlow</h1>
        </div>
        <p className="subtitle">Visualize your data instantly.</p>
      </header>

      <main className="app-main">
        {!fileName ? (
          <FileUpload onFileUpload={handleFileUpload} />
        ) : (
          <div className="workspace">
            <div className="workspace-header">
              <div className="file-info">
                <FileSpreadsheet size={24} className="file-icon" />
                <span className="file-name">{fileName}</span>
              </div>
              <button className="clear-btn" onClick={handleClear}>
                <Trash2 size={18} />
                Clear Data
              </button>
            </div>
            <DataTable data={data} columns={columns} />
          </div>
        )}
        
        {error && (
          <div className="error-toast">
            {error}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
