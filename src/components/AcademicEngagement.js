import React from 'react';
import { academicEngagements } from '../data/profile';
import ExperienceRole from './ExperienceRole';
import './Experience.css';

const AcademicEngagement = () => {
  if (!academicEngagements.length) return null;

  return (
    <div className="experience academic-engagement">
      <h2 className="experience-section-title">Academic Engagement</h2>
      {academicEngagements.map((exp) => (
        <ExperienceRole key={exp.id} exp={exp} showCompany={false} />
      ))}
    </div>
  );
};

export default AcademicEngagement;
