import React from 'react';
import { companyLogoUrl } from '../utils/companyLogo';

const ExperienceRole = ({ exp, showCompany = true }) => {
  const logoSrc = showCompany && exp.logoDomain ? companyLogoUrl(exp.logoDomain) : null;
  const showCompanyRow = showCompany && exp.company;

  return (
    <div className="experience-item">
      {showCompanyRow && (
        <div className="experience-company">
          {logoSrc && (
            <img src={logoSrc} alt="" className="experience-company-logo" width={28} height={28} />
          )}
          {exp.companyLinkedIn ? (
            <a
              href={exp.companyLinkedIn}
              target="_blank"
              rel="noopener noreferrer"
              className="experience-company-name"
            >
              {exp.company}
            </a>
          ) : (
            <span className="experience-company-name">{exp.company}</span>
          )}
        </div>
      )}
      <h3 className="experience-role">{exp.role}</h3>
      <p className="experience-period">
        {exp.period} · {exp.location}
      </p>
      <p className="experience-summary">{exp.summary}</p>
    </div>
  );
};

export default ExperienceRole;
