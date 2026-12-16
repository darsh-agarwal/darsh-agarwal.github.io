import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { FiDownload } from 'react-icons/fi';
import { SiLeetcode, SiCodeforces, SiKaggle } from 'react-icons/si';
import { person } from '../data/profile';
import { downloadResume } from '../utils/downloadResume';
import Toast from './Toast';
import './SocialIcons.css';

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
  x: FaXTwitter,
  email: FaEnvelope,
  leetcode: SiLeetcode,
  codeforces: SiCodeforces,
  kaggle: SiKaggle,
};

const SocialIcons = () => {
  const [toast, setToast] = useState('');

  const handleResumeDownload = () => {
    downloadResume();
    setToast('Resume download started!');
  };

  return (
    <>
      <div className="social-icons">
        {person.social.map(({ id, label, href, icon }) => {
          const Icon = ICONS[icon];
          if (!Icon) return null;
          return (
            <a
              key={id}
              className={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon aria-hidden="true" />
            </a>
          );
        })}
      </div>
      <div className="resume-cta">
        <button
          type="button"
          className="resume-cta-btn"
          onClick={handleResumeDownload}
          aria-label="Download CV as PDF"
          title="Download CV (PDF)"
        >
          <FiDownload className="resume-cta-icon" aria-hidden="true" />
          <span className="resume-cta-label">Download CV</span>
          <span className="resume-cta-ext" aria-hidden="true">
            PDF
          </span>
        </button>
      </div>
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
};

export default SocialIcons;
