
import React from 'react';

const CodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="border-b border-gray-700 p-4 bg-gray-900">
      <div className="container mx-auto flex items-center space-x-3">
        <CodeIcon />
        <h1 className="text-2xl font-bold text-gray-100">
          UIXPERTS LABS - Code Reviewer
        </h1>
      </div>
    </header>
  );
};
