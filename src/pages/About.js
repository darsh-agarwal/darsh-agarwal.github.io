import React from 'react';
import { Link } from 'react-router-dom';
import SocialIcons from '../components/SocialIcons';
import Experience from '../components/Experience';
import AcademicEngagement from '../components/AcademicEngagement';
import EducationBlock from '../components/EducationBlock';
import PopRef from '../components/PopRef';
import { person } from '../data/profile';
import { withBasePath } from '../utils/sitePaths';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <h1 className="about-name">{person.name}</h1>

        <img
          src={withBasePath('/Pfp.jpg')}
          alt={person.profileImageAlt}
          className="profile-picture"
        />
        <SocialIcons />
        <div className="intro-text">
          <p>
            Hi! I&apos;m an Applied Machine learning Scientist currently working on Represenational
            Learning problems such entity embeddings and semantic ids. Beyond embeddings, I&apos;m
            interested in causal ML and probabilistic graphs to drive smarter
            decisions and help machines reason better. My vision with AI is to make it think{' '}
            <PopRef
              variant="humanly"
              card={
                <>
                  <strong>Thinking Humanly:</strong> Cognitive modeling that mirrors the emotional
                  subtext and nuance of human thought.
                  <small>Ref: Russell &amp; Norvig, 2021</small>
                </>
              }
            >
              humanly
            </PopRef>
            .
          </p>
          <p>
            I enjoy playing and listening to  {' '}
            <PopRef
              variant="music"
              href={person.links.satieJeTeVeux}
              external
              card={
                <>
                  <strong>Je te veux</strong> — a lilting 1891 waltz Erik Satie composed for the
                  painter Suzanne Valadon. The title simply means &ldquo;I want you.&rdquo;
                  <small>Satie performed it himself at the piano in Parisian salons.</small>
                </>
              }
            >
            music
            </PopRef>
            , sports (
            <PopRef
              variant="bayern"
              card={
                <>
                  <strong>Mia san mia!</strong> Bavarian for &ldquo;We are who we are&rdquo; — FC
                  Bayern Munich&apos;s club motto, embraced by fans as a statement of identity and
                  pride.
                  <small>Literal translation: &ldquo;We are us.&rdquo;</small>
                </>
              }
            >
              <span className="bayern-mia">Mia</span> <span className="bayern-san">san</span>{' '}
              <span className="bayern-mia">mia!</span>
            </PopRef>
            ), and write{' '}
            <Link to="/creative" className="intro-link">
              haikus
            </Link>{' '}
            about things I discern around me.
          </p>
        </div>
      </div>
      <Experience />
      <AcademicEngagement />
      <EducationBlock />
    </div>
  );
};

export default About;
