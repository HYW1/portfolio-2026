import React from 'react';
import { Project } from '../types';

type Props = {
  project: Project;
  onClick: (project: Project) => void;
  index: string;
};

const ProjectCard: React.FC<Props> = ({ project, onClick, index }) => {
  return (
    <button
      type="button"
      onClick={() => onClick(project)}
      className="w-full text-left rounded-2xl overflow-hidden border border-black/10 hover:border-black/30 transition-colors bg-white"
    >
      <img src={project.coverImage} alt={project.title} className="w-full h-64 object-cover" />
      <div className="p-6 space-y-3">
        <span className="text-xs opacity-60">#{index}</span>
        <h3 className="text-2xl font-bold">{project.title}</h3>
        <p className="opacity-70">{project.summary}</p>
      </div>
    </button>
  );
};

export default ProjectCard;
