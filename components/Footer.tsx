
import React from 'react';

const footerLinks = [
  { name: 'Official Docs', href: 'https://microsoft.github.io/autogen/' },
  { name: 'GitHub Repo', href: 'https://github.com/microsoft/autogen' },
  { name: 'Crash Course Video', href: 'https://www.youtube.com/watch?v=yDpV_jgO93c' },
  { name: 'NotebookLM Source', href: 'https://notebooklm.google.com/notebook/479af19b-20c2-4dc7-8c67-2ebc55486420?authuser=1' }
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900/50 border-t border-slate-800">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <p className="text-sm text-slate-400 mb-4 md:mb-0">
            An interactive guide to the AutoGen framework.
          </p>
          <div className="flex space-x-6">
            {footerLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-400 hover:text-indigo-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};