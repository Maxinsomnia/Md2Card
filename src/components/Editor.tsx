import React from 'react';
import { useStore } from '../store/useStore';

export const Editor: React.FC = () => {
  const { originalText, setOriginalText } = useStore();

  return (
    <div className="flex flex-col h-full w-full bg-white border-r border-gray-200">
      <div className="p-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Markdown Editor</h2>
      </div>
      <textarea
        className="flex-1 w-full p-4 resize-none focus:outline-none font-mono text-sm text-gray-800 bg-transparent"
        value={originalText}
        onChange={(e) => setOriginalText(e.target.value)}
        placeholder="Enter your markdown here..."
      />
    </div>
  );
};
