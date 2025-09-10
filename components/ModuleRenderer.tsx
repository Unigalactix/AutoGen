import React from 'react';
import type { Module } from '../types';
import { Agent } from '../types';
import { ConceptGrid } from './ConceptGrid';
import { AgentDiagram } from './AgentDiagram';
import { CodeSnippet } from './CodeSnippet';
import { CodeWorkspace } from './CodeWorkspace';
import { ArchitectureDiagram } from './ArchitectureDiagram';

interface ModuleRendererProps {
  module: Module;
}

export const ModuleRenderer: React.FC<ModuleRendererProps> = ({ module }) => {
  return (
    <div className="max-w-5xl mx-auto animate-fade-in">
      <header className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white flex items-center gap-4">
          <span className="text-4xl">{module.emoji}</span>
          {module.title}
        </h1>
      </header>
      <div className="space-y-8">
        {module.content.map((item, index) => {
          const key = `${module.id}-${index}`;
          switch (item.type) {
            case 'heading':
              return <h2 key={key} className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-slate-800">{item.text}</h2>;
            case 'paragraph':
              return <p key={key} className="text-base md:text-lg text-slate-300 leading-relaxed">{item.text}</p>;
            case 'conceptGrid':
              return <ConceptGrid key={key} />;
            case 'agentDiagram':
              return <AgentDiagram key={key} steps={item.steps} agents={item.agents} />;
            case 'architectureDiagram':
              return <ArchitectureDiagram key={key} components={item.components} />;
            case 'code':
              return (
                 <div key={key}>
                    {item.title && <h3 className="text-xl font-semibold mb-2 text-slate-100">{item.title}</h3>}
                    <CodeSnippet code={item.code} language={item.language} />
                 </div>
              );
            case 'workspace':
              return <CodeWorkspace key={key} scenario={item.scenario} />;
            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};