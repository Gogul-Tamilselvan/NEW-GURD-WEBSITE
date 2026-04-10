import React from 'react';
import ContentPage from '../components/ContentPage';

const LangarHeritage = () => {
  return (
    <ContentPage title="Langar & Heritage" imageSrc="/services_card.png">
      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>A Legacy of Equality</h2>
      <p>
        The concept of Langar (the community kitchen) was established by Guru Nanak Dev Ji, the first Sikh Guru. At a time when caste systems and social hierarchies were rigid, Langar was a revolutionary act — where kings and commoners sat side-by-side to eat the same meal.
      </p>
      <p>
        This simple but profound idea — that everyone deserves to eat together as equals — was radical in 15th century India, and it remains meaningful today.
      </p>

      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '40px' }}>Equality in Action</h2>
      <p>
        In our Gurdwara, Langar is served to all visitors, no matter their background. This practice reminds us that in the eyes of the Creator, we are all one. The food is strictly vegetarian to ensure that people of all dietary beliefs can eat together without exception.
      </p>
      
      <div style={{ background: '#111', color: '#d4af37', padding: '30px', borderRadius: '8px', marginTop: '30px', display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ color: '#fff' }}>Free of Charge</h4>
          <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Langar is served completely free of charge to everyone. It is funded by the voluntary donations and Seva of our Sangat.</p>
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ color: '#fff' }}>Prepared by Volunteers</h4>
          <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Our Langar is cooked and served by dedicated volunteers — men and women of all ages — who give their time as an act of Seva.</p>
        </div>
        <div style={{ flex: 1, minWidth: '200px' }}>
          <h4 style={{ color: '#fff' }}>Always Vegetarian</h4>
          <p style={{ fontSize: '0.9rem', color: '#ccc' }}>All Langar food is strictly vegetarian, ensuring people of every faith and dietary background can eat together with dignity.</p>
        </div>
      </div>

      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '40px' }}>Langar in Glasgow</h2>
      <p>
        For over 50 years, our Gurdwara has been a provider of food and fellowship in Glasgow. Today, we continue this tradition every single week — serving hundreds of meals to our community, to new visitors, and to anyone who walks through our doors.
      </p>
    </ContentPage>
  );
};

export default LangarHeritage;
