import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fade-in">
      <section className="hero-section">
        <div className="hero-left"></div>
        <div className="hero-right">
          <p style={{ letterSpacing: '2px' }}>W E L C O M E &nbsp; T O</p>
          <div className="hero-divider"></div>
          <h2>GURU TEGH BAHADUR GURDWARA GLASGOW</h2>
          <div className="hero-divider"></div>
          <p style={{ letterSpacing: '5px', marginTop: '20px' }}>W E B S I T E</p>
        </div>
      </section>

      <div className="container">
        <div className="gold-card text-center">
          <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Welcome to Shri Guru Tegh Bahadur Gurdwara</h2>
          <p>
            The Gurdwara Sahib is also referred to as a Sikh Temple, where Sikhs come to congregate and practice their faith. 
            The Sikh Religion revolves around three fundamental core beliefs, one of them is to remember and believe in One God. 
            Secondly, to earn an honest living and thirdly to share a proportion of these earnings within the community/ with the needy and disadvantages (no matter which background they are from). 
            The Sikh religion teaches the equality of all human beings.
          </p>
          <p>
            Anyone can come to the Sikh Temple, there is no restriction against any religion/ caste.
          </p>
          <p>
            Religious programmes are conducted on a daily basis and cultural learning is held on Sundays.
          </p>
          <p>
            The Gurdwara Sahib has a religious priest (Granthi Ji) which conduct religious duties. 
          </p>
          <p>
            Shri Guru Tegh Bahadur Gurdwara when opened at 32 St Andrew's Drive in the late 1960’s by the Sikh Community. 
          </p>
          <p>
            Since the last 50 years, the local Sikh Community has been congregating at 32 St Andrew's Drive every Sunday and serves langar to its community.
          </p>
        </div>

        <section className="cards-grid">
          <Link to="/sikhism" className="feature-card" style={{backgroundImage: "url('/sikhism_card.png')"}}>
            <h3>Sikhism</h3>
            <button className="card-btn">Learn More</button>
          </Link>
          <Link to="/services" className="feature-card" style={{backgroundImage: "url('/services_card.png')"}}>
            <h3>Services / Gurpurbs</h3>
            <button className="card-btn">Learn More</button>
          </Link>
          <Link to="/education" className="feature-card" style={{backgroundImage: "url('/education_card.png')"}}>
            <h3>Education</h3>
            <button className="card-btn">Learn More</button>
          </Link>
        </section>

        <section className="live-stream-section" style={{marginBottom: '40px', border: '1px solid #d4af37'}}>
           {/* Placeholder for iframe / stream */}
           <div style={{display: 'flex', background: '#000', color: '#fff'}}>
              <div style={{flex: 1, padding: '20px', minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                 <h3>Live Kirtan Sri Harmandir Sahib</h3>
                 {/* Live Stream Embed would go here */}
              </div>
              <div style={{flex: 2, backgroundImage: "url('/golden_temple.png')", backgroundSize: 'cover', backgroundPosition: 'center'}}>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
