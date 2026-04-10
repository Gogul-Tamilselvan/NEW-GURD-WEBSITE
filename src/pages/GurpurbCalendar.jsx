import React from 'react';
import ContentPage from '../components/ContentPage';

const GurpurbCalendar = () => {
  return (
    <ContentPage title="Gurpurb Calendar 2026" imageSrc="/services_card.png">
      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>Holy Observances</h2>
      <p>
        Dates of significance for the Sikh community, celebrated by Gurdwaras around the world. 
        Below is the list of Gurpurbs participated in by many Gurdwaras around the world.
      </p>

      <div style={{ marginTop: '30px', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', border: '1px solid #d4af37' }}>
          <thead>
            <tr style={{ background: '#111', color: '#d4af37' }}>
              <th style={{ padding: '15px', textAlign: 'left', border: '1px solid #d4af37' }}>Occasion</th>
              <th style={{ padding: '15px', textAlign: 'left', border: '1px solid #d4af37' }}>Significance</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Parkash Guru Gobind Singh Ji</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Birthday celebration of the 10th Guru</td>
            </tr>
            <tr style={{ background: '#f9f9f9' }}>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Hola Mohalla</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Sikh festival of martial arts and spirit</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Vaisakhi</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Birth of the Khalsa (1699)</td>
            </tr>
            <tr style={{ background: '#f9f9f9' }}>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Martyrdom Guru Arjan Dev Ji</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Remembrance of the 5th Guru's sacrifice</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Parkash Guru Granth Sahib Ji</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>First installation of the holy scripture</td>
            </tr>
            <tr style={{ background: '#f9f9f9' }}>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Bandi Chhor Divas</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>The Day of Liberation / Diwali</td>
            </tr>
            <tr>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Parkash Guru Nanak Dev Ji</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Birthday of the founder of Sikhism</td>
            </tr>
            <tr style={{ background: '#f9f9f9' }}>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}><strong>Martyrdom Guru Tegh Bahadur Ji</strong></td>
              <td style={{ padding: '12px', border: '1px solid #d4af37' }}>Remembrance of our namesake 9th Guru's sacrifice</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '40px', padding: '25px', border: '1px solid #d4af37', borderRadius: '8px', background: 'rgba(212, 175, 55, 0.05)' }}>
        <h3 style={{ marginTop: 0 }}>Take on Sewa for a Gurpurb</h3>
        <p>
          If you or your family would like to volunteer sewa for any of these occasions, please contact the Committee to get more information.
        </p>
        <button className="btn" style={{ background: '#d4af37', color: '#111', border: 'none', padding: '10px 20px', cursor: 'pointer', fontWeight: 'bold' }}>
          Contact Committee
        </button>
      </div>
    </ContentPage>
  );
};

export default GurpurbCalendar;
