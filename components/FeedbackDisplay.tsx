
import React from 'react';

interface FeedbackDisplayProps {
  feedback: string;
  isLoading: boolean;
  error: string | null;
}

// Simple Markdown to HTML parser
const parseFeedbackToHTML = (text: string) => {
    let html = text
        .replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-4 mb-2">$1</h3>')
        .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-5 mb-3 border-b border-gray-700 pb-2">$1</h2>')
        .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-6 mb-4 border-b border-gray-700 pb-2">$1</h1>')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code class="bg-gray-900 text-green-accent px-2 py-1 rounded-md font-mono text-sm">$1</code>')
        .replace(/```(\w+)?\s*([\s\S]*?)```/g, '<pre class="bg-gray-900 p-4 rounded-md overflow-x-auto my-4"><code class="font-mono text-sm">$2</code></pre>')
        .replace(/^\* (.*$)/gim, '<li class="ml-6">$1</li>')
        .replace(/(<li>.*<\/li>)/gs, '<ul class="list-disc list-inside my-2">$1</ul>')
        .replace(/\n/g, '<br />')
        .replace(/<br \/><ul/g, '<ul')
        .replace(/<\/ul><br \/>/g, '</ul>');
        
    return { __html: html };
};

export const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ feedback, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-400">
            <svg className="animate-spin h-10 w-10 text-blue-accent mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-lg">Gemini is analyzing your code...</p>
            <p className="text-sm mt-1">This may take a moment.</p>
        </div>
      );
    }
    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-red-400 p-4">
          <h3 className="text-lg font-bold mb-2">An Error Occurred</h3>
          <p className="text-center">{error}</p>
        </div>
      );
    }
    if (feedback) {
      return (
        <div 
          className="prose prose-invert max-w-none text-gray-300 leading-relaxed"
          dangerouslySetInnerHTML={parseFeedbackToHTML(feedback)}
        />
      );
    }
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="text-xl font-medium">Code review feedback will appear here</h3>
        <p className="mt-2 text-center">Enter your code on the left and click "Review Code" to get started.</p>
      </div>
    );
  };

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg h-full min-h-[400px] lg:min-h-[calc(60vh + 104px)]">
      <div className="p-3 border-b border-gray-700">
        <h2 className="text-lg font-semibold text-gray-200">Feedback</h2>
      </div>
      <div className="p-6 overflow-y-auto h-[calc(100% - 53px)]">
        {renderContent()}
      </div>
    </div>
  );
};
