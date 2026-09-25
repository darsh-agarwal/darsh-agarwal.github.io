import React, { useState } from 'react';
import { FiChevronsDown, FiChevronsUp } from 'react-icons/fi';
import { experiences } from '../data/profile';
import ExperienceRole from './ExperienceRole';
import './Experience.css';
import './SiteButton.css';

const CURRENT_ROLE_COUNT = 2;

const Experience = () => {
  const [pastWorkOpen, setPastWorkOpen] = useState(false);
  const currentRoles = experiences.slice(0, CURRENT_ROLE_COUNT);
  const pastRoles = experiences.slice(CURRENT_ROLE_COUNT);

  return (
    <div className="experience">
      <h1>Experience</h1>
      {currentRoles.map((exp) => (
        <ExperienceRole key={exp.id} exp={exp} />
      ))}

      {pastRoles.length > 0 && (
        <div className="past-work-section">
          <button
            type="button"
            className="chevron-toggle"
            aria-expanded={pastWorkOpen}
            aria-label={pastWorkOpen ? 'Hide earlier roles' : `Show ${pastRoles.length} earlier role${pastRoles.length === 1 ? '' : 's'}`}
            title={pastWorkOpen ? 'Show less' : 'Earlier roles'}
            onClick={() => setPastWorkOpen((open) => !open)}
          >
            {pastWorkOpen ? <FiChevronsUp aria-hidden="true" /> : <FiChevronsDown aria-hidden="true" />}
          </button>
          {pastWorkOpen && (
            <div className="past-work-list">
              {pastRoles.map((exp) => (
                <ExperienceRole key={exp.id} exp={exp} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Experience;
