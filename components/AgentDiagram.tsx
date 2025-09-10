import React, { useState } from 'react';
import type { DiagramStep } from '../types';
import { Agent } from '../types';
import { CodeSnippet } from './CodeSnippet';

interface AgentDiagramProps {
    steps: DiagramStep[];
    agents: Agent[];
}

const AGENT_ICONS: Record<Agent, string> = {
    [Agent.User]: '👤',
    [Agent.UserProxy]: '🤖',
    [Agent.Assistant]: '🧠',
    [Agent.Critic]: '🧐',
};

const AgentBox: React.FC<{ name: string; icon: string; isActive: boolean; isThinking: boolean; isExecuting: boolean; }> = ({ name, icon, isActive, isThinking, isExecuting }) => (
  <div className={`relative flex flex-col items-center justify-center p-4 border rounded-lg transition-all duration-300 w-36 h-36 md:w-40 md:h-40
    ${isActive ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/20' : 'border-slate-700 bg-slate-800/50'}
    ${(isThinking || isExecuting) ? 'animate-pulse' : ''}`}>
    
    {isExecuting ? (
      <>
        <svg className="animate-spin h-8 w-8 text-sky-400 mb-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <div className="font-bold text-sm text-center">{name}</div>
        <div className="text-xs text-sky-400 mt-1 text-center">Executing code...</div>
      </>
    ) : (
      <>
        <div className="text-4xl mb-2">{icon}</div>
        <div className="font-bold text-sm text-center">{name}</div>
        {isThinking && <div className="absolute bottom-4 text-xs text-sky-400">Thinking...</div>}
      </>
    )}
  </div>
);

const Arrow: React.FC<{ isVisible: boolean }> = ({ isVisible }) => (
  <div className="flex-1 flex items-center justify-center px-2">
    <svg width="100%" height="24" viewBox="0 0 100 24" className={`transition-opacity duration-500 ${isVisible ? 'opacity-100' : 'opacity-20'}`}>
      <path d="M0 12 L90 12" stroke={isVisible ? "#6366f1" : "#475569"} strokeWidth="2" strokeDasharray={isVisible ? "none" : "4 4"} />
      <path d="M85 7 L95 12 L85 17" stroke={isVisible ? "#6366f1" : "#475569"} strokeWidth="2" fill="none" />
    </svg>
  </div>
);

export const AgentDiagram: React.FC<AgentDiagramProps> = ({ steps, agents }) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const step = currentStep >= 0 ? steps[currentStep] : null;

  const handleNext = () => setCurrentStep((prev) => (prev + 1));
  const handleReset = () => setCurrentStep(-1);
  
  const isFinalStep = currentStep === steps.length - 1;

  return (
    <div className="bg-slate-800/50 p-4 md:p-8 rounded-2xl border border-slate-700 shadow-xl my-4">
        <div className="flex items-center justify-center md:justify-between w-full">
            {agents.map((agent, index) => (
                <React.Fragment key={agent}>
                    <AgentBox 
                        name={agent.replace(/([A-Z])/g, ' $1').trim()}
                        icon={AGENT_ICONS[agent]}
                        isActive={step?.activeAgent === agent} 
                        isThinking={!!step?.isThinking && step?.activeAgent === agent} 
                        isExecuting={!!step?.isExecuting && step?.activeAgent === agent} 
                    />
                    {index < agents.length - 1 && <Arrow isVisible={step?.from === agent || step?.to === agent || step?.to === agents[index+1] || step?.from === agents[index+1]} />}
                </React.Fragment>
            ))}
      </div>

      <div className="mt-8 bg-slate-900/50 p-4 rounded-lg min-h-[180px] border border-slate-700">
        <p className="font-mono text-xs text-sky-300 mb-2">
          {currentStep > -1 ? `STEP ${currentStep + 1} / ${steps.length}` : 'AWAITING INTERACTION'}
        </p>
        <p className="text-slate-300 mb-4 text-sm">{step?.message || "Click 'Start Simulation' to begin."}</p>
        {step?.code && <CodeSnippet code={step.code} language={step.code === 'TERMINATE' ? 'text' : 'python'}/>}
      </div>

       <div className="mt-6 flex justify-center gap-4">
        <button
          onClick={currentStep === -1 ? handleNext : handleReset}
          className="px-6 py-2 font-semibold text-white bg-slate-700 hover:bg-slate-600 rounded-md transition-colors"
        >
          {currentStep === -1 ? 'Start Simulation' : 'Reset'}
        </button>
         {currentStep > -1 && (
            <button
                onClick={handleNext}
                disabled={isFinalStep}
                className="px-6 py-2 font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-md transition-colors disabled:bg-slate-600 disabled:cursor-not-allowed"
            >
                {isFinalStep ? 'Finished' : 'Next Step'}
            </button>
         )}
      </div>
    </div>
  );
};