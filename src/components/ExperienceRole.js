import React from 'react';
import { companyLogoUrl } from '../utils/companyLogo';
import { withBasePath } from '../utils/sitePaths';
import ExpandableText from './ExpandableText';

// A local file in public/logos wins over the favicon service, which has no
// logo for every company and silently returns a generic globe when it misses.
function resolveLogo(exp) {
  if (exp.logoSrc) return withBasePath(exp.logoSrc);
  return companyLogoUrl(exp.logoDomain);
}

// summaryLink turns one phrase inside the summary into a link, rather than
// hanging a separate button off the card.
function renderSummary(exp) {
  const { summary, summaryLink } = exp;
  if (!summaryLink || !summary?.includes(summaryLink.text)) return summary;

  const [before, ...rest] = summary.split(summaryLink.text);
  return (
    <>
      {before}
      <a
        className="experience-summary-link"
        href={summaryLink.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        {summaryLink.text}
      </a>
      {rest.join(summaryLink.text)}
    </>
  );
}

const ExperienceRole = ({ exp, showCompany = true }) => {
  const logoSrc = showCompany ? resolveLogo(exp) : null;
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
      {exp.bullets?.length ? (
        <ExpandableText
          items={exp.bullets}
          summary={renderSummary(exp)}
          className="experience-expandable"
          keepSummaryWhenExpanded
        />
      ) : (
        <p className="experience-summary">{renderSummary(exp)}</p>
      )}
    </div>
  );
};

export default ExperienceRole;
