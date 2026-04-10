import React from 'react';
import ContentPage from '../components/ContentPage';

const MissionVision = () => {
  return (
    <ContentPage title="Mission & Vision" imageSrc="/golden_temple.png">
      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>Our Mission</h2>
      <p>
        The mission of Shri Guru Tegh Bahadur Gurdwara and SGTB Education & Cultural Charity is to facilitate spiritual growth, provide education, and foster a sense of belonging within the Sikh community and the wider Glasgow population.
      </p>

      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '30px' }}>Our Vision</h2>
      <p>
        Our vision is to be a beacon of interfaith harmony and selfless service (Seva). We aim to build a state-of-the-art facility that serves as a hub for cultural learning, Punjabi language education, and social welfare programs.
      </p>
      <p>
        Through the new Gurdwara Sahib, we aspire to create a lasting legacy for future generations — a place where faith, culture, and community come together in the heart of Glasgow.
      </p>

      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '30px' }}>Our Values</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
        <div style={{ padding: '20px', borderLeft: '4px solid #d4af37', background: '#f5f5f5' }}>
          <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#111' }}>Equality</h4>
          <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>We treat every human being with the same dignity and respect, regardless of background, religion, or status.</p>
        </div>
        <div style={{ padding: '20px', borderLeft: '4px solid #d4af37', background: '#f5f5f5' }}>
          <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#111' }}>Service (Seva)</h4>
          <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>We believe in serving the needy without expectation of reward. Selfless service is at the heart of Sikh life.</p>
        </div>
        <div style={{ padding: '20px', borderLeft: '4px solid #d4af37', background: '#f5f5f5' }}>
          <h4 style={{ margin: 0, fontSize: '1.2rem', color: '#111' }}>Unity</h4>
          <p style={{ marginTop: '10px', fontSize: '0.95rem' }}>We strive to bring people together through the message of "One God" — fostering interfaith understanding.</p>
        </div>
      </div>
    </ContentPage>
  );
};

export default MissionVision;
