import React from 'react';
import { Project } from '../types';

const AIChat: React.FC<{ projects: Project[] }> = ({ projects }) => {
  return (
    <div className="fixed right-4 bottom-4 bg-black text-white rounded-xl px-4 py-3 shadow-lg max-w-xs">
      <p className="text-xs uppercase tracking-wider opacity-70">AI Assistant</p>
      <p className="text-sm mt-1">Loaded {projects.length} projects.</p>
    </div>
  );
};

export default AIChat;
