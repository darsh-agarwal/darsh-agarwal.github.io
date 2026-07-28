import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaFilePdf } from 'react-icons/fa';
import { SiLeetcode, SiCodeforces, SiKaggle } from 'react-icons/si';
import { person } from '../data/profile';
import { downloadResume } from '../utils/downloadResume';
import Toast from './Toast';
import './SocialIcons.css';

const ICONS = {
  github: FaGithub,
  linkedin: FaLinkedin,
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
        <button
          type="button"
          className="social-icons-resume"
          onClick={handleResumeDownload}
          aria-label="Download resume"
          title="Download resume (PDF)"
        >
          <FaFilePdf aria-hidden="true" />
        </button>
      </div>
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
};

export default SocialIcons;
