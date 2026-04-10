import React from 'react';
import ContentPage from '../components/ContentPage';

const Sikhism = () => {
  return (
    <ContentPage title="Sikhism" imageSrc="/sikhism_card.png">
      <h2>The Core of Our Faith</h2>
      <p>
        Sikhism was founded in the 15th century in the Punjab region of the Indian subcontinent by Guru Nanak Dev Ji and continued to evolve under the guidance of ten successive Sikh Gurus.
        It is the fifth-largest organized religion in the world, with over 30 million Sikhs globally.
      </p>
      
      <h3>The Three Pillars</h3>
      <div style={{ marginLeft: '20px', marginBottom: '20px' }}>
        <h4>1. Naam Japna (Meditation)</h4>
        <p>Remember and believe in One God. Meditate on the divine name at all times.</p>
        
        <h4>2. Kirat Karni (Honest Living)</h4>
        <p>Earn an honest living through hard work, truthfulness, and righteousness.</p>
        
        <h4>3. Vand Chakhna (Sharing)</h4>
        <p>Share a proportion of your earnings within the community and with those in need.</p>
      </div>

      <h2>The Guru Granth Sahib Ji</h2>
      <p>
        The central religious scripture of Sikhism is the Guru Granth Sahib Ji, which is regarded by Sikhs as the final, sovereign, and eternal living Guru. 
        It contains the writings of the Sikh Gurus as well as select works of other saints of different faiths, emphasizing the universal nature of the religion.
      </p>

      <h2>The Five Ks (Panj Kakaar)</h2>
      <p>Initiated Sikhs (Khalsa) wear five articles of faith, known as the Five Ks, which are symbols of their dedication to the Guru and the Sikh way of life:</p>
      <ul>
        <li><strong>Kesh:</strong> Uncut hair, a symbol of spirituality and acceptance of God's will.</li>
        <li><strong>Kangha:</strong> A wooden comb, symbolizing cleanliness and discipline.</li>
        <li><strong>Kara:</strong> An iron or steel bracelet, symbolizing a link to the Guru and restraint from evil deeds.</li>
        <li><strong>Kachhera:</strong> Specially designed cotton underwear, symbolizing modesty and moral restraint.</li>
        <li><strong>Kirpan:</strong> A ceremonial sword, representing the duty to stand up for justice and protect the weak.</li>
      </ul>
    </ContentPage>
  );
};

export default Sikhism;
