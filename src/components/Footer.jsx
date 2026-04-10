import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <a href="#" className="footer-btn">Internal Client Area</a>
        <p>&copy; {new Date().getFullYear()} Shri Guru Tegh Bahadur Gurdwara Glasgow. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
