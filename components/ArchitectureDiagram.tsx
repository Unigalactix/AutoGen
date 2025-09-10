import React, { useState } from 'react';
import type { ArchitectureComponent } from '../types';

interface ArchitectureDiagramProps {
  components: ArchitectureComponent[];
}

const DiagramBlock: React.FC<{
  component: ArchitectureComponent;
  isSelected: boolean;
  onSelect: (id: string) => void;
  isPrimary?: boolean;
}> = ({ component, isSelected, onSelect, isPrimary = false }) => {
  const baseClasses = "flex items-center justify-center p-4 rounded-lg border text-center font-semibold cursor-pointer transition-all duration-300 h-full";
  const selectedClasses = "border-indigo-500 bg-indigo-500/20 text-white shadow-lg shadow-indigo-500/10 scale-105";
  const unselectedClasses = "border-slate-700 bg-slate-800/60 text-slate-300 hover:bg-slate-800 hover:border-slate-600";
  const primaryClasses = "bg-indigo-600 border-indigo-500 text-white hover:bg-indigo-500";
  
  const getDynamicClasses = () => {
    if (isSelected) return selectedClasses;
    if (isPrimary) return `${unselectedClasses} ${primaryClasses}`;
    return unselectedClasses;
  };
  
  return (
    <div
      style={{ gridArea: component.gridArea }}
      className={`${baseClasses} ${getDynamicClasses()}`}
      onClick={() => onSelect(component.id)}
      role="button"
      tabIndex={0}
      aria-pressed={isSelected}
    >
      {component.title}
    </div>
  );
};


export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ components }) => {
  const [selectedId, setSelectedId] = useState('core');
  const selectedComponent = components.find(c => c.id === selectedId) || components[0];

  return (
    <div className="bg-slate-800/50 p-4 md:p-8 rounded-2xl border border-slate-700 shadow-xl my-4">
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Diagram */}
        <div className="flex-1 min-w-0">
           <div 
            className="grid gap-2 md:gap-4"
            style={{
                gridTemplateAreas: `
                    'devtools . appslabel appslabel'
                    'devtools . magentic yourapp'
                    'devtools framework framework framework'
                    'devtools framework framework framework'
                    'devtools framework framework framework'
                `,
                gridTemplateColumns: 'auto 1fr 1fr 1fr',
                gridTemplateRows: 'auto auto 1fr',
            }}
           >
            {/* Dev Tools Wrapper */}
            <div style={{ gridArea: 'devtools' }} className="p-2 border-2 border-dashed border-slate-600 rounded-lg flex items-center">
                <div className="flex flex-col gap-2 md:gap-4 w-full h-full">
                   <div className="flex-1 flex items-center justify-center -rotate-90 whitespace-nowrap">
                    <p className="text-sm font-bold tracking-widest text-slate-400">DEV TOOLS</p>
                   </div>
                   <div className="h-20">
                    <DiagramBlock component={components.find(c => c.id === 'studio')!} isSelected={selectedId === 'studio'} onSelect={setSelectedId} />
                   </div>
                   <div className="h-20">
                    <DiagramBlock component={components.find(c => c.id === 'bench')!} isSelected={selectedId === 'bench'} onSelect={setSelectedId} />
                   </div>
                </div>
            </div>

            {/* Apps Label */}
            <div style={{gridArea: 'appslabel'}} className="text-center text-sm font-bold tracking-widest text-slate-400 mb-2">APPS</div>

            {/* App Blocks - Self-positioning */}
            <DiagramBlock component={components.find(c => c.id === 'magentic-one')!} isSelected={selectedId === 'magentic-one'} onSelect={setSelectedId} />
            <DiagramBlock component={components.find(c => c.id === 'yourapp')!} isSelected={selectedId === 'yourapp'} onSelect={setSelectedId} isPrimary />

            {/* Framework Wrapper */}
            <div 
                className="p-4 border-2 border-dashed border-slate-600 rounded-lg grid gap-2 md:gap-4"
                 style={{
                    gridArea: 'framework',
                    gridTemplateAreas: `
                        'frameworklabel frameworklabel'
                        'extensions yourextensions'
                        'agentchat agentchat'
                        'core core'
                    `,
                    gridTemplateColumns: '1fr 1fr'
                }}
            >
                <div style={{gridArea: 'frameworklabel'}} className="flex items-center justify-center gap-2 text-center text-sm font-bold tracking-widest text-slate-400 mb-2">
                    <span className="bg-slate-900 text-white text-xs font-bold p-1 rounded">AG</span> FRAMEWORK
                </div>
                
                {/* Framework items */}
                <DiagramBlock component={components.find(c => c.id === 'extensions')!} isSelected={selectedId === 'extensions'} onSelect={setSelectedId} />
                <DiagramBlock component={components.find(c => c.id === 'yourextensions')!} isSelected={selectedId === 'yourextensions'} onSelect={setSelectedId} isPrimary />
                <DiagramBlock component={components.find(c => c.id === 'agentchat')!} isSelected={selectedId === 'agentchat'} onSelect={setSelectedId} />
                <DiagramBlock component={components.find(c => c.id === 'core')!} isSelected={selectedId === 'core'} onSelect={setSelectedId} />
            </div>
          </div>
        </div>

        {/* Description Panel */}
        <div className="flex-1 lg:max-w-sm bg-slate-900/50 p-6 rounded-lg border border-slate-700">
            <h3 className="text-xl font-bold text-indigo-400 mb-3">{selectedComponent.title}</h3>
            <p className="text-slate-300 leading-relaxed">{selectedComponent.description}</p>
        </div>
      </div>
    </div>
  );
};
