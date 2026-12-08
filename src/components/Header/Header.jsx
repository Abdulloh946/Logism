import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        
        {/* Logo */}
        <a href="#" className="navbar-logo">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M11 6C11 4.34315 12.3431 3 14 3C15.6569 3 17 4.34315 17 6V12C17 13.6569 15.6569 15 14 15C12.3431 15 11 13.6569 11 12V6Z"
              transform="rotate(45 14 9)"
              fill="#5454D4"
            />
            <path
              d="M15 11C15 9.34315 16.3431 8 18 8C19.6569 8 21 9.34315 21 11V21C21 22.6569 19.6569 24 18 24C16.3431 24 15 22.6569 15 21V11Z"
              transform="rotate(45 18 16)"
              fill="#FF7143"
            />
            <path
              d="M19 19C19 17.3431 20.3431 16 22 16C23.6569 16 25 17.3431 25 19V25C25 26.6569 23.6569 28 22 28C20.3431 28 19 26.6569 19 25V19Z"
              transform="rotate(45 22 22)"
              fill="#5454D4"
            />
          </svg>
          <span className="logo-text">
            logoipsum
            <span className="logo-dot"></span>
          </span>
        </a>

        {/* Navigation Links */}
        <nav className="navbar-links">
          <a href="#home" className="nav-link active">Home</a>
          <a href="#features" className="nav-link">Features</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#blog" className="nav-link">Blog</a>
        </nav>

        {/* CTA Button */}
        <a href="#get-started" className="navbar-btn">Get Started</a>

      </div>
    </header>
  );
};

export default Header;