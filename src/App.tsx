import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { SuggestionList } from './components/SuggestionList';
import { fetchYouTubeSuggestions } from './services/youtubeService';
// FIX: Import AI analysis components and services to integrate the feature.
import { AnalysisDisplay } from './components/AnalysisDisplay';
import { analyzeKeywordsWithGemini } from './services/geminiService';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  // FIX: Add state for AI analysis and separate loading states for better UX.
  const [analysis, setAnalysis] = useState<string>('');
  const [isSuggestionsLoading, setIsSuggestionsLoading] = useState<boolean>(false);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string) => {
    if (!query) return;

    setError(null);
    setSuggestions([]);
    setAnalysis('');
    setIsSuggestionsLoading(true);
    setIsAnalysisLoading(true);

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
      // FIX: Explicitly convert items to string to resolve TypeScript error where 'uniqueSuggestions' is inferred as Set<unknown>.
      const sortedSuggestions = Array.from(uniqueSuggestions, item => String(item)).sort();

      setSuggestions(sortedSuggestions);
      setIsSuggestionsLoading(false);

      // FIX: Trigger AI analysis after fetching suggestions.
      if (sortedSuggestions.length > 0) {
        const geminiAnalysis = await analyzeKeywordsWithGemini(query, sortedSuggestions);
        setAnalysis(geminiAnalysis);
      } else {
        setAnalysis('No suggestions were found for this keyword to perform an analysis.');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setSuggestions([]);
      setAnalysis('');
    } finally {
      setIsSuggestionsLoading(false);
      setIsAnalysisLoading(false);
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
          isLoading={isSuggestionsLoading || isAnalysisLoading}
        />

        {error && (
          <div className="mt-6 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center max-w-4xl mx-auto">
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}

        {/* FIX: Implement a two-column layout for suggestions and AI analysis. */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          <div>
            <SuggestionList 
              suggestions={suggestions} 
              isLoading={isSuggestionsLoading}
              searchTerm={searchTerm}
            />
          </div>
          <div>
            <AnalysisDisplay 
              analysis={analysis}
              isLoading={isAnalysisLoading}
            />
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        {/* FIX: Update footer to credit Gemini AI. */}
        <p>Powered by YouTube Suggestions &amp; Gemini AI</p>
      </footer>
    </div>
  );
};

export default App;