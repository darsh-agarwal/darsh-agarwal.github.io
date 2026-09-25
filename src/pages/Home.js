import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import SocialIcons from '../components/SocialIcons';
import NewsFeed from '../components/NewsFeed';
import Experience from '../components/Experience';
import AcademicEngagement from '../components/AcademicEngagement';
import EducationBlock from '../components/EducationBlock';
import ProjectList from '../components/ProjectList';
import PublicationList from '../components/PublicationList';
import PopRef from '../components/PopRef';
import { person } from '../data/profile';
import { withBasePath } from '../utils/sitePaths';
import './About.css';
import './Home.css';

// The app uses HashRouter, so the URL hash is already the router — native
// "#work" anchors would collide with it. Each section is a route instead, so
// /#/work is still a shareable link that lands on the right part of one page.
export const SECTION_ROUTES = {
  '/news': 'news',
  '/experience': 'experience',
  '/work': 'work',
};

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    const sectionId = SECTION_ROUTES[location.pathname];

    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Wait a frame so the section is laid out before we measure it.
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname]);

  return (
    <div className="home-page">
      <section className="home-section" id="about">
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
              Hi! I&apos;m an Applied Machine Learning Scientist at Meesho, working on
              Representation Learning problems such as entity embeddings and semantic IDs for
              large-scale retrieval and personalization. Beyond embeddings, I&apos;m interested in
              causal ML and probabilistic graphs to drive smarter decisions and help machines
              reason better. My vision with AI is to make it think{' '}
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
              I enjoy playing and listening to{' '}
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
      </section>

      <section className="home-section" id="news">
        <NewsFeed />
      </section>

      <section className="home-section" id="experience">
        <Experience />
        <AcademicEngagement />
        <EducationBlock />
      </section>

      <section className="home-section home-section--work" id="work">
        <h1>My Work</h1>
        <h2>Publications</h2>
        <PublicationList />
        <h2>Projects</h2>
        <ProjectList />
      </section>
    </div>
  );
};

export default Home;
