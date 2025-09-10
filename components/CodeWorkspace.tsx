import React, { useState, useEffect, useRef } from 'react';
import type { WorkspaceScenario, WorkspaceExecutionLog } from '../types';

// Let TypeScript know that Prism is available on the global scope
declare const Prism: any;

interface CodeWorkspaceProps {
  scenario: WorkspaceScenario;
}

export const CodeWorkspace: React.FC<CodeWorkspaceProps> = ({ scenario }) => {
  const [code, setCode] = useState(scenario.initialCode);
  const [output, setOutput] = useState<WorkspaceExecutionLog[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Reset state when scenario changes
    setCode(scenario.initialCode);
    setOutput([]);
    setIsRunning(false);
  }, [scenario]);

  useEffect(() => {
    // Re-run highlighting whenever the code changes
    if (typeof Prism !== 'undefined') {
      Prism.highlightAll();
    }
  }, [code]);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [output]);

  const handleRun = () => {
    setIsRunning(true);
    setOutput([]);
    let logIndex = 0;

    const intervalId = setInterval(() => {
      if (logIndex < scenario.executionLog.length) {
        setOutput(prev => [...prev, scenario.executionLog[logIndex]]);
        logIndex++;
      } else {
        clearInterval(intervalId);
        setIsRunning(false);
      }
    }, 1200); // Simulate network/execution delay

    return () => clearInterval(intervalId);
  };

  const handleReset = () => {
    setIsRunning(false); // This will also clear any running intervals via a cleanup effect if we add one.
    setOutput([]);
    setCode(scenario.initialCode);
  };
  
  return (
    <div className="bg-slate-800/50 rounded-2xl border border-slate-700 overflow-hidden">
      {/* Code Editor */}
      <div className="p-4 border-b border-slate-700">
        <label htmlFor="code-editor" className="block text-sm font-medium text-slate-300 mb-2">
            Code Editor (Editable with Syntax Highlighting)
        </label>
        <div className="bg-slate-900/70 rounded-lg border border-slate-700 relative h-72">
            {/* Prism.js highlighted code */}
            <pre className="code-editor-pre h-full overflow-auto" aria-hidden="true">
              <code className="language-python">
                {code}
              </code>
            </pre>
            {/* Editable textarea overlay */}
            <textarea
                id="code-editor"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="code-editor-textarea"
                spellCheck="false"
                aria-label="Code Editor"
            />
        </div>
      </div>
      
      {/* Controls and Console */}
      <div className="p-4">
        <div className="flex items-center gap-4 mb-4">
            <button
                onClick={handleRun}
                disabled={isRunning}
                className="px-5 py-2 font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed flex items-center gap-2"
            >
            {isRunning ? (
                <>
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Running...
                </>
            ) : "▶️ Run Simulation" }
            </button>
            <button onClick={handleReset} className="px-5 py-2 font-semibold bg-slate-700 hover:bg-slate-600 rounded-md transition-colors">
                Reset
            </button>
        </div>
        <div className="bg-slate-900/70 rounded-lg border border-slate-700 h-80 p-4 font-mono text-xs text-slate-300 overflow-y-auto">
            <p className="text-slate-500 mb-2">Simulated Console Output:</p>
            {output.map((line, index) => (
                <div key={index} className={`p-2 rounded ${line.isExecutionResult ? 'bg-sky-900/30' : 'bg-transparent'}`}>
                    {line.agent && <span className="font-bold text-indigo-400">{line.agent} {'>'} </span>}
                    <span className="whitespace-pre-wrap">{line.message}</span>
                    {line.code && (
                        <div className="mt-2 p-2 border border-slate-600 rounded bg-slate-800/50 text-sky-300">
                           <pre><code>{line.code}</code></pre>
                        </div>
                    )}
                </div>
            ))}
            {isRunning && <div className="animate-pulse">|</div>}
            <div ref={consoleEndRef} />
        </div>
      </div>
    </div>
  );
};