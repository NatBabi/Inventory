import React, { useState } from 'react';
import { Search, Filter } from 'lucide-react';

interface DataTableProps {
  data: any[];
  columns: string[];
}

export const DataTable: React.FC<DataTableProps> = ({ data, columns }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [columnFilters, setColumnFilters] = useState<Record<string, string>>({});
  const [showFilters, setShowFilters] = useState(false);

  if (!data || data.length === 0) {
    return (
      <div className="empty-state">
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
    // 1. Global Search
    const matchesGlobal = columns.some((col) =>
      String(row[col] || '')
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
    
    // 2. Column Filters
    const matchesColumns = columns.every((col) => {
      const filterValue = columnFilters[col];
      if (!filterValue) return true; // If no filter for this column, it passes
      return String(row[col] || '')
        .toLowerCase()
        .includes(filterValue.toLowerCase());
    });

    return matchesGlobal && matchesColumns;
  });

  return (
    <div className="data-table-container">
      <div className="table-header-controls">
        <div className="search-bar">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search all data..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="controls-right" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <button 
            className="filter-toggle-btn"
            onClick={() => setShowFilters(!showFilters)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: showFilters ? 'var(--accent-color)' : 'var(--bg-tertiary)',
              color: showFilters ? 'white' : 'var(--text-primary)',
              border: '1px solid var(--border-color)',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '0.875rem'
            }}
          >
            <Filter size={16} />
            {showFilters ? 'Hide Column Filters' : 'Show Column Filters'}
          </button>

          <div className="table-info">
            Showing {filteredData.length} entries
          </div>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              {columns.map((col, idx) => (
                <th key={idx}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <span>{col}</span>
                    {showFilters && (
                      <input
                        type="text"
                        placeholder={`Filter...`}
                        value={columnFilters[col] || ''}
                        onChange={(e) => handleColumnFilterChange(col, e.target.value)}
                        style={{
                          width: '100%',
                          minWidth: '100px',
                          background: 'var(--bg-secondary)',
                          border: '1px solid var(--border-color)',
                          color: 'var(--text-primary)',
                          padding: '0.35rem 0.5rem',
                          borderRadius: '4px',
                          fontSize: '0.75rem',
                          outline: 'none',
                          fontWeight: 'normal'
                        }}
                      />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredData.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {columns.map((col, colIdx) => (
                  <td key={colIdx}>{row[col] !== undefined && row[col] !== null ? String(row[col]) : ''}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
