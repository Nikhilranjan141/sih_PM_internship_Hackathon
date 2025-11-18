import React, { useState } from 'react';
import './AnnouncementBanner.css'; // CSS in src/components
import { useTranslation } from '../hooks/useTranslation';

const AnnouncementBanner = () => {
  const { t } = useTranslation();
  const [isPaused, setIsPaused] = useState(false);

  // Define the announcement text
  const announcements = [
    t('Internship Screening & Selection – Ongoing! Please check your dashboard, email, and SMS regularly for updates.'),
    t('Link Aadhaar with Your Bank Account – Now Easier! You can now seed your Aadhaar directly via the PMIS dashboard. This ensures smooth Direct Benefit Transfer (DBT) payments.'),
  ];

  const togglePause = () => {
    setIsPaused(!isPaused);
  };

  return (
    <div className="announcement-banner">
      <button 
        className="pause-btn" 
        onClick={togglePause} 
        aria-label={isPaused ? 'Resume scrolling' : 'Pause scrolling'}
      >
        {isPaused ? '▶️' : '⏸️'}
      </button>
      <div className={`announcement-scroller ${isPaused ? 'paused' : ''}`}>
        {announcements.map((announcement, index) => (
          <span key={index} className="announcement-text">
            {announcement} &nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        ))}
        {/* Duplicate for seamless looping */}
        {announcements.map((announcement, index) => (
          <span key={`duplicate-${index}`} className="announcement-text">
            {announcement} &nbsp;&nbsp;&nbsp;&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBanner;