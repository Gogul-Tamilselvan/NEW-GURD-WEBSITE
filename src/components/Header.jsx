import React from 'react';

const Header = () => {
  return (
    <header className="header-banner">
      <div className="container">
        <div className="header-banner-top">
          <span>WAHEGURU JI KA KHALSA</span>
          <div className="khanda-logo" style={{ background: 'transparent' }}>
            <img src="/logo.png" alt="Ek Onkar Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
          <span>WAHEGURU JI KI FATEH</span>
        </div>
        <div className="header-banner-title">
          <h1>Shri Guru Tegh Bahadur Gurdwara</h1>
          <h2>S I K H &nbsp; T E M P L E</h2>
        </div>
      </div>
    </header>
  );
};

export default Header;
