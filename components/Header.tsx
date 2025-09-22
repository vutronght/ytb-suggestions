
import React from 'react';
import { YouTubeIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center gap-4">
        <YouTubeIcon className="h-8 w-8 text-red-600" />
        <h1 className="text-2xl font-bold text-white tracking-tight">
          YouTube Keyword Explorer
        </h1>
      </div>
    </header>
  );
};
