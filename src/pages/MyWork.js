import React from 'react';
import ExpandableText from '../components/ExpandableText';
import ProjectList from '../components/ProjectList';
import PublicationList from '../components/PublicationList';
import { awards, awardsSummary } from '../data/profile';
import './MyWork.css';

const MyWork = () => {
  return (
    <div className="work-page">
      <h1>My Work</h1>
      <ProjectList />
      <h2>Publications</h2>
      <PublicationList />
      <h2>Awards & Highlights</h2>
      <div className="awards-section">
        <ExpandableText items={awards} summary={awardsSummary} />
      </div>
    </div>
  );
};

export default MyWork;
