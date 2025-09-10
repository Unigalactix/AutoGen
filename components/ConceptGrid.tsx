import React from 'react';
import type { Concept } from '../types';
import { getConcepts } from '../content/modules';

const ConceptCard: React.FC<{ concept: Concept }> = ({ concept }) => (
  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 h-full transition-all hover:border-indigo-500 hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1">
    {concept.icon}
    <h3 className="text-lg font-bold mb-2 text-white">{concept.title}</h3>
    <p className="text-slate-400 text-sm">{concept.description}</p>
  </div>
);

export const ConceptGrid: React.FC = () => {
  const concepts = getConcepts();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
      {concepts.map((concept) => (
        <ConceptCard key={concept.title} concept={concept} />
      ))}
    </div>
  );
};
