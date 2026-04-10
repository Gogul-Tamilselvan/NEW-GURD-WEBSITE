import React from 'react';
import ContentPage from '../components/ContentPage';

const VisitorGuide = () => {
  return (
    <ContentPage title="Visitor Guide" imageSrc="/golden_temple.png">
      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>Welcome to Our Community</h2>
      <p>
        The Shri Guru Tegh Bahadur Gurdwara is open to everyone, regardless of nationality, religion, age, or gender. We welcome you to experience our prayers, community kitchen, and peaceful atmosphere.
      </p>

      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '40px' }}>What to Expect</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '15px' }}>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
          <strong style={{ fontSize: '1.2rem', color: '#111' }}>Before You Enter — Remove Your Shoes</strong>
          <p style={{ margin: '5px 0 0 0' }}>As a mark of respect, all visitors are requested to remove their shoes in the designated area near the entrance. Shoe storage is available at the door.</p>
        </div>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
          <strong style={{ fontSize: '1.2rem', color: '#111' }}>Cover Your Head</strong>
          <p style={{ margin: '5px 0 0 0' }}>All visitors must cover their heads at all times while inside the prayer hall. Headscarves are usually available at the entrance for those who do not have one.</p>
        </div>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
          <strong style={{ fontSize: '1.2rem', color: '#111' }}>Entering the Prayer Hall</strong>
          <p style={{ margin: '5px 0 0 0' }}>The main hall is where we congregate to listen to Gurbani (hymns). Upon entering, most people bow before the Guru Granth Sahib Ji as an act of respect.</p>
        </div>
        <div style={{ padding: '15px', borderBottom: '1px solid #eee' }}>
          <strong style={{ fontSize: '1.2rem', color: '#111' }}>Sit on the Floor</strong>
          <p style={{ margin: '5px 0 0 0' }}>We sit on the carpeted floor to show everyone is equal. For those who find it difficult to sit on the floor due to health reasons, chairs are provided at the back.</p>
        </div>
        <div style={{ padding: '15px' }}>
          <strong style={{ fontSize: '1.2rem', color: '#111' }}>Langar — The Free Kitchen</strong>
          <p style={{ margin: '5px 0 0 0' }}>After the service, you are warmly invited to join us for Langar — a nutritious vegetarian meal served in our community hall free of charge.</p>
        </div>
      </div>

    </ContentPage>
  );
};

export default VisitorGuide;
