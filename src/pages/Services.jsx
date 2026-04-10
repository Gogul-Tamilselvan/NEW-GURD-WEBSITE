import React from 'react';
import ContentPage from '../components/ContentPage';

const Services = () => {
  return (
    <ContentPage title="Daily Services" imageSrc="/services_card.png">
      <h2>Daily Schedule</h2>
      <p>The Gurdwara is open daily for private prayer and reflection. Langar is available every Sunday after the Diwan.</p>
      
      <div style={{ overflowX: 'auto', marginBottom: '40px' }}>
        <table style={{width: '100%', textAlign: 'left', borderCollapse: 'collapse', border: '1px solid #d4af37'}}>
          <thead style={{background: '#111', color: '#d4af37'}}>
            <tr>
              <th style={{padding: '12px'}}>Service</th>
              <th style={{padding: '12px'}}>Time (approx)</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{borderBottom: '1px solid #d4af37'}}>
              <th style={{padding: '12px'}}>Prakash & Nitnem</th>
              <td style={{padding: '12px'}}>6:00 AM - 8:00 AM</td>
            </tr>
            <tr style={{borderBottom: '1px solid #d4af37'}}>
              <th style={{padding: '12px'}}>Rehras Sahib</th>
              <td style={{padding: '12px'}}>5:30 PM - 6:30 PM (Winter) / 6:30 PM - 7:30 PM (Summer)</td>
            </tr>
            <tr>
              <th style={{padding: '12px'}}>Sukhasan</th>
              <td style={{padding: '12px'}}>7:30 PM (Winter) / 8:30 PM (Summer)</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Sunday Diwan</h2>
      <p>Our main congregation takes place every Sunday. All are welcome to join us in prayer and fellowship.</p>
      <div style={{background: 'rgba(212, 175, 55, 0.05)', padding: '25px', borderRadius: '8px', border: '1px solid #d4af37'}}>
        <ul style={{listStyle: 'none', padding: 0}}>
          <li style={{marginBottom: '10px'}}><strong>10:30 AM:</strong> Sukhmani Sahib Path</li>
          <li style={{marginBottom: '10px'}}><strong>12:00 PM:</strong> Kirtan & Katha</li>
          <li style={{marginBottom: '10px'}}><strong>1:15 PM:</strong> Ardas, Hukamnama & Anand Sahib</li>
          <li style={{marginBottom: '0'}}><strong>1:30 PM onwards:</strong> Guru Ka Langar (Community Meal)</li>
        </ul>
      </div>

      <h2 style={{marginTop: '40px'}}>Special Ceremonies</h2>
      <p>
        The Gurdwara Sahib Ji hosts a range of special ceremonies and events throughout the year, including Akhand Paaths, Sehj Paaths, and Anand Karaj (Sikh Weddings). 
        Please contact the committee if you wish to book a ceremony.
      </p>
    </ContentPage>
  );
};

export default Services;
