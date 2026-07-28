import React from 'react';
import ExpandableText from './ExpandableText';
import { projects } from '../data/profile';
import './ProjectList.css';
import './ActionButton.css';

const ProjectList = () => {
  const openLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="project-list">
      <h2>Projects</h2>
      {projects.map((project) => (
        <div key={project.id} className="project-item">
          <h3>{project.name}</h3>
          <p className="project-tech">{project.tech}</p>
          <div className="action-btn-row">
            <button type="button" className="action-btn" onClick={() => openLink(project.link)}>
              GitHub
            </button>
          </div>
          <ExpandableText items={project.bullets} summary={project.summary} />
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
