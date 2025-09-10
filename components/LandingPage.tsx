import React from 'react';

interface LandingPageProps {
  onStartLearning: () => void;
}

const features = [
  {
    icon: '💬',
    title: 'Multi-Agent Conversations',
    description: 'Build applications with multiple agents that can collaborate to accomplish complex tasks.',
  },
  {
    icon: '🙋',
    title: 'Human-in-the-loop',
    description: 'Seamlessly integrate human feedback and control into agent workflows for safer, more reliable results.',
  },
  {
    icon: '✍️',
    title: 'Code Generation & Execution',
    description: 'Enable agents to write, execute, and debug code in various languages to solve problems dynamically.',
  },
  {
    icon: '🎨',
    title: 'Highly Customizable',
    description: 'Easily customize agents to specialize in different roles and capabilities for sophisticated workflows.',
  },
];

const resources = [
  { name: 'Official AutoGen Docs', href: 'https://microsoft.github.io/autogen/', description: 'The comprehensive official documentation.' },
  { name: 'AutoGen GitHub Repo', href: 'https://github.com/microsoft/autogen', description: 'Explore the source code and contribute.' },
  { name: 'AutoGen Crash Course Video', href: 'https://www.youtube.com/watch?v=yDpV_jgO93c', description: 'The video that inspired this guide.' },
  { name: 'NotebookLM Source', href: 'https://notebooklm.google.com/notebook/479af19b-20c2-4dc7-8c67-2ebc55486420?authuser=1', description: 'The source material and notes for the video.' },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onStartLearning }) => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24 px-4 bg-slate-900">
        <h1 className="text-4xl md:text-6xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400 mb-4">
          Learn Microsoft AutoGen
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-8">
          An interactive guide to building next-generation AI applications with multiple, collaborating agents. Master the fundamentals from core concepts to group chats.
        </p>
        <button
          onClick={onStartLearning}
          className="px-8 py-4 font-bold text-lg text-white bg-indigo-600 hover:bg-indigo-500 rounded-lg transition-all transform hover:scale-105 shadow-lg shadow-indigo-500/20"
        >
          Start Learning Now
        </button>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-12">Why AutoGen?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="bg-slate-800/50 p-6 rounded-xl border border-slate-700 text-center">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-slate-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Resources Section */}
      <section className="py-16 md:py-20 px-4 bg-slate-900/70 border-t border-slate-800">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-3xl font-bold text-center mb-12">Project Resources</h2>
           <div className="space-y-4">
            {resources.map((resource) => (
                <a 
                    key={resource.name}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-4 bg-slate-800/50 border border-slate-700 rounded-lg hover:bg-slate-800 hover:border-indigo-500 transition-all"
                >
                    <h3 className="font-semibold text-indigo-400">{resource.name}</h3>
                    <p className="text-sm text-slate-400">{resource.description}</p>
                </a>
            ))}
           </div>
        </div>
      </section>

    </div>
  );
};
