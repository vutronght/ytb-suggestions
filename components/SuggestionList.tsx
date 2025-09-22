import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { SearchIcon, DownloadIcon } from './Icons';

interface SuggestionListProps {
  suggestions: string[];
  isLoading: boolean;
  searchTerm: string;
}

export const SuggestionList: React.FC<SuggestionListProps> = ({ suggestions, isLoading, searchTerm }) => {

  const handleExport = () => {
    if (suggestions.length === 0 || !searchTerm) return;

    const header = "Keyword Suggestions\n";
    const csvContent = suggestions.join('\n');
    const fullCsv = header + csvContent;

    // Use BOM for UTF-8 compatibility in Excel
    const blob = new Blob(['\uFEFF' + fullCsv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    const fileName = `${searchTerm.replace(/\s+/g, '_')}_suggestions.csv`;

    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 shadow-lg">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-200">YouTube Suggestions ({suggestions.length})</h2>
        {suggestions.length > 0 && !isLoading && (
          <button
            onClick={handleExport}
            className="flex items-center gap-2 bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-500 transition duration-200 text-sm"
            aria-label="Export suggestions to CSV"
          >
            <DownloadIcon className="h-4 w-4" />
            Export CSV
          </button>
        )}
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="space-y-2 max-h-[60vh] overflow-y-auto pr-2">
          {suggestions.length > 0 ? (
            suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-700/50 rounded-lg hover:bg-gray-700 transition-colors duration-200">
                <SearchIcon className="h-4 w-4 text-gray-400 flex-shrink-0" />
                <span className="text-gray-300">{suggestion}</span>
              </div>
            ))
          ) : (
            <div className="text-center py-10 text-gray-500">
                <p>Enter a keyword and click Search to see suggestions.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
