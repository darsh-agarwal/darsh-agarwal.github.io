import React from 'react';
import { education } from '../data/profile';
import ExpandableText from './ExpandableText';
import './Experience.css';

const EducationBlock = () => {
  return (
    <div className="experience education-block">
      <h2 className="experience-section-title">Education</h2>
      <div className="experience-item">
        <h3>{education.degree}</h3>
        <p className="experience-period">
          {education.school}, {education.location} · {education.period}
        </p>
        <p className="experience-meta">
          CGPA: {education.cgpa} · {education.specialization}
        </p>
        {education.highlights?.length ? (
          <ExpandableText
            items={education.highlights}
            summary={education.summary}
            keepSummaryWhenExpanded
          />
        ) : (
          <p className="experience-summary">{education.summary}</p>
        )}
      </div>
    </div>
  );
};

export default EducationBlock;
