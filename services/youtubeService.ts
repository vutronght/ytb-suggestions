export async function fetchYouTubeSuggestions(query: string): Promise<string[]> {
  if (!query) return [];

  const targetUrl = `http://suggestqueries.google.com/complete/search?client=youtube&ds=yt&q=${encodeURIComponent(query)}`;
  
  // Use the personal Cloudflare Worker as the CORS proxy.
  const proxyBaseUrl = 'https://youtube-suggestion.vutronghta.workers.dev/';
  
  // FIX: Pass the target URL as a URL-encoded query parameter for robustness.
  // This requires the Cloudflare Worker to be updated to read this parameter.
  const proxyUrl = `${proxyBaseUrl}?url=${encodeURIComponent(targetUrl)}`;
  
  try {
    const response = await fetch(proxyUrl);
    
    if (!response.ok) {
      // Provide a more specific error if the proxy itself fails (e.g., wrong URL)
      if (response.status >= 400 && response.status < 500) {
         throw new Error(`Your CORS proxy returned an error (Status: ${response.status}). Please check if your Worker URL is correct and that its code has been updated.`);
      }
      throw new Error(`Network response was not ok. Status: ${response.status}`);
    }
    
    const text = await response.text();
    
    // The response is JSONP, so we need to extract the JSON part.
    const jsonpData = text.substring(text.indexOf('(') + 1, text.lastIndexOf(')'));
    const data = JSON.parse(jsonpData);
    
    if (data && Array.isArray(data[1])) {
      // Suggestions are in the second element of the array, as an array of arrays.
      return data[1].map((item: any[]) => item[0]);
    }
    
    return [];
  } catch (error) {
    console.error("Failed to fetch YouTube suggestions:", error);
    // Re-throw a more informative error for the UI to display.
    throw new Error(error instanceof Error ? error.message : "An unknown error occurred while fetching suggestions.");
  }
}