import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { SuggestionList } from './components/SuggestionList';
import { fetchYouTubeSuggestions } from './services/youtubeService';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    if (!query) return;

    setError(null);
    setSuggestions([]);
    setIsLoading(true);

    try {
      // Create search queries for the seed keyword and variations (a-z)
      const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
      const searchQueries = [query, ...alphabet.map(char => `${query} ${char}`)];

      // Fetch all suggestions in parallel
      const suggestionPromises = searchQueries.map(fetchYouTubeSuggestions);
      const suggestionArrays = await Promise.all(suggestionPromises);

      // Flatten the array of arrays and use a Set to get unique values
      const uniqueSuggestions = new Set(suggestionArrays.flat());
      
      // Convert Set back to an array and sort alphabetically
      const sortedSuggestions = Array.from(uniqueSuggestions, item => String(item)).sort();

      setSuggestions(sortedSuggestions);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-6">
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {error && (
          <div className="mt-6 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center max-w-4xl mx-auto">
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}

        <div className="mt-8 max-w-4xl mx-auto">
          <SuggestionList 
            suggestions={suggestions} 
            isLoading={isLoading}
            searchTerm={searchTerm}
          />
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by YouTube Suggestions</p>
      </footer>
    </div>
  );
};

export default App;