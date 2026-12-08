import React from 'react';
import './Navbar.css';
import heroIllustration from '../../assets/pose_7.png';

const Navbar = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Grow your
            <br />
            subscription
            <br />
            business
          </h1>

          <p className="hero-subtitle">
            Outcome-centered products that reduce churn, optimize pricing, and
            grow your subscription business end-to-end.
          </p>

          <div className="hero-actions">
            <a href="#get-started" className="hero-btn">
              Get Started
            </a>

            <a href="#next-section" className="hero-scroll-btn" aria-label="Scroll down">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 5V19M12 19L6 13M12 19L18 13"
                  stroke="#19191B"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <img
            src={heroIllustration}
            alt="Subscription business illustration"
            className="hero-image"
          />
        </div>
      </div>

      <div className="hero-partners">
        <div className="hero-partners-container">
          <div className="partner-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9.5" stroke="#9B9AA1" strokeWidth="2" />
              <path
                d="M5.5 9.5C8 7.5 11.5 8 14 10.5C16.5 13 18.5 12.5 20.5 10.5"
                stroke="#9B9AA1"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M4.5 14C7.5 12 11 12.5 13.5 15C15.5 17 17.5 17.5 19.5 16"
                stroke="#9B9AA1"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="partner-text-bold">logoipsum</span>
          </div>

          <div className="partner-item">
            <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
              <path
                d="M2 4V20M6 6V18M10 8V16M14 10V14M18 11.5V12.5"
                stroke="#9B9AA1"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="partner-text-spaced">LOGOIPSUM</span>
          </div>

          <div className="partner-item partner-stack">
            <div className="partner-dots">
              <span className="dot-square" />
              <span className="dot-circle" />
              <span className="dot-circle" />
            </div>
            <span className="partner-text-bold">logoipsum</span>
          </div>

          <div className="partner-item">
            <svg width="26" height="20" viewBox="0 0 26 20" fill="none">
              <path
                d="M4 11C4 6.58172 7.58172 3 12 3C16.4183 3 20 6.58172 20 11H4Z"
                fill="#9B9AA1"
              />
              <path
                d="M2 14.5C5 12.5 8.5 12.5 11.5 14.5C14.5 16.5 18 16.5 21 14.5"
                stroke="#9B9AA1"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M4 18C6.5 16.5 9.5 16.5 12 18C14.5 19.5 17.5 19.5 20 18"
                stroke="#9B9AA1"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="partner-text-bold">logoipsum</span>
          </div>

          <div className="partner-item">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 19V9C5 5.68629 7.68629 3 11 3H17C18.6569 3 20 4.34315 20 6V16C20 17.6569 18.6569 19 17 19H5Z"
                stroke="#9B9AA1"
                strokeWidth="2.2"
              />
              <circle cx="12.5" cy="11" r="3" stroke="#9B9AA1" strokeWidth="2.2" />
            </svg>
            <span className="partner-text-bold">logoipsum</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Navbar;