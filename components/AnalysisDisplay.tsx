
import React from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { SparklesIcon } from './Icons';

interface AnalysisDisplayProps {
  analysis: string;
  isLoading: boolean;
}

const FormattedAnalysis: React.FC<{ text: string }> = ({ text }) => {
    const lines = text.split('\n');
    return (
        <div className="prose prose-invert prose-sm md:prose-base max-w-none text-gray-300 space-y-4">
            {lines.map((line, index) => {
                if (line.startsWith('### ') || line.startsWith('## ') || line.startsWith('# ')) {
                    const level = line.startsWith('### ') ? 3 : (line.startsWith('## ') ? 2 : 1);
                    const content = line.substring(level + 1);
                    const Tag = `h${level + 2}` as keyof JSX.IntrinsicElements;
                    return <Tag key={index} className="font-bold text-gray-100 border-b border-gray-700 pb-1">{content}</Tag>;
                }
                if (line.startsWith('- ') || line.startsWith('* ')) {
                    return <li key={index} className="ml-5">{line.substring(2)}</li>;
                }
                if (/^\d+\.\s/.test(line)) {
                     return <li key={index} className="ml-5 list-decimal">{line.replace(/^\d+\.\s/, '')}</li>;
                }
                return <p key={index}>{line}</p>;
            })}
        </div>
    );
};

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({ analysis, isLoading }) => {
  return (
    <div className="bg-gray-800/60 border border-gray-700 rounded-xl p-6 shadow-lg h-full">
      <div className="flex items-center gap-3 mb-4">
        <SparklesIcon className="h-6 w-6 text-red-500" />
        <h2 className="text-xl font-semibold text-gray-200">AI Content Strategy Analysis</h2>
      </div>
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <LoadingSpinner />
        </div>
      ) : (
        <div className="max-h-[60vh] overflow-y-auto pr-2">
            {analysis ? (
               <FormattedAnalysis text={analysis} />
            ) : (
                <div className="text-center py-10 text-gray-500">
                    <p>AI analysis will appear here after suggestions are fetched.</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
};
