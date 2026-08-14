import React, { useCallback, useState } from 'react';
import { UploadCloud } from 'lucide-react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave' || e.type === 'drop') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        onFileUpload(file);
      }
    },
    [onFileUpload]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div
        className={`relative group flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-2xl transition-all duration-300 ease-out bg-slate-900/50 backdrop-blur-sm
          ${isDragging 
            ? 'border-emerald-500 bg-emerald-500/10 scale-[1.02] shadow-xl shadow-emerald-500/10' 
            : 'border-slate-700 hover:border-slate-500 hover:bg-slate-800/50 shadow-lg shadow-black/20'
          }
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center gap-4 pointer-events-none">
          <div className={`p-4 rounded-full transition-colors duration-300 ${isDragging ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-emerald-50 group-hover:bg-slate-700 group-hover:text-emerald-400'}`}>
            <UploadCloud size={48} className={isDragging ? 'scale-110 transition-transform duration-300' : 'transition-transform duration-300'} />
          </div>
          
          <div className="space-y-1">
            <h3 className="text-xl font-semibold text-slate-100">Upload your Excel File</h3>
            <p className="text-slate-400 text-sm">Drag and drop your .xlsx or .csv file here</p>
          </div>
          
          <div className="flex items-center w-full max-w-xs my-4 opacity-50">
            <div className="flex-1 h-px bg-slate-700"></div>
            <span className="px-4 text-xs font-medium text-slate-500 uppercase tracking-wider">or</span>
            <div className="flex-1 h-px bg-slate-700"></div>
          </div>
        </div>

        <label className="relative cursor-pointer z-10 group/btn">
          <span className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 bg-emerald-600 rounded-lg shadow-md hover:bg-emerald-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-500/25 active:translate-y-0 active:shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-900">
            Browse Files
          </span>
          <input
            type="file"
            className="sr-only"
            accept=".xlsx, .xls, .csv"
            onChange={handleChange}
          />
        </label>
      </div>
    </div>
  );
};
