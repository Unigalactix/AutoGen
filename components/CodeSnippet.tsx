import React, { useState } from 'react';

interface CodeSnippetProps {
  code: string;
  language: string;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    // Use focus-within on the parent to apply a focus outline that is not clipped by overflow-hidden
    <div className="bg-slate-900/70 rounded-lg border border-slate-700 relative overflow-hidden my-4 focus-within:outline focus-within:outline-2 focus-within:outline-indigo-500 focus-within:outline-offset-2 transition-all">
      {/* Live region for screen reader announcements of the copy status */}
      <span aria-live="polite" className="sr-only">
        {copied ? 'Code copied to clipboard' : ''}
      </span>
      <div className="absolute top-2 right-2 flex items-center gap-2">
         <span className="text-xs text-slate-400 font-mono pr-2" aria-hidden="true">{language}</span>
        <button 
          onClick={handleCopy} 
          className="px-3 py-1 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 rounded-md text-xs transition-colors"
          aria-label="Copy code to clipboard"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
      {/* Make the <pre> element focusable. The parent div will handle the visual focus indicator. */}
      <pre 
        className="p-4 text-sm overflow-x-auto"
        tabIndex={0}
      >
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
};