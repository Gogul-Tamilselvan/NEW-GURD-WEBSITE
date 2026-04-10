import React from 'react';
import ContentPage from '../components/ContentPage';

const Donations = () => {
  return (
    <ContentPage title="Donations" imageSrc="/golden_temple.png">
      <h2>Help Us Build a New Gurdwara</h2>
      <p>
        We are currently raising funds for the construction of a new, purpose-built Gurdwara Sahib in Glasgow to better serve our growing community. 
        Your generous donations will help provide better facilities for Langar, larger prayer halls, and dedicated classrooms for education.
      </p>

      <div style={{ background: 'rgba(0,0,0,0.1)', padding: '20px', borderRadius: '4px', margin: '30px 0', borderLeft: '4px solid #d4af37' }}>
        <h3>Bank Transfer</h3>
        <p><strong>Account Name:</strong> SGTB Education & Cultural Charity</p>
        <p><strong>Sort Code:</strong> 82-64-11</p>
        <p><strong>Account No:</strong> 10023456</p>
        <p><em>Please use reference: Building Fund</em></p>
      </div>

      <h2>Contribute Towards Langar</h2>
      <p>
        If you wish to contribute towards community Langar, please contact the Gurdwara committee to book a date. 
        You can sponsor Langar for special occasions, anniversaries, or in memory of loved ones.
      </p>

      <h2>Online PayPal Donations</h2>
      <p>
        You can also make a secure online donation through PayPal using a credit or debit card.
      </p>
      <button className="btn" style={{marginTop: '15px'}}>Donate via PayPal</button>
    </ContentPage>
  );
};

export default Donations;
