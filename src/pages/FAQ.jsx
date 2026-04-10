import React from 'react';
import ContentPage from '../components/ContentPage';

const FAQ = () => {
  const faqs = [
    {
      q: "Can non-Sikhs visit the Gurdwara?",
      a: "Yes, the Gurdwara is open to everyone regardless of faith, background, or nationality. We welcome all visitors to experience our prayers and community kitchen."
    },
    {
      q: "Do I need to book before visiting?",
      a: "No prior booking is required for general visits or joining the Langar. However, for large group visits or special ceremonies, please contact the committee in advance."
    },
    {
      q: "What should I wear?",
      a: "Modest and comfortable clothing is appreciated. All visitors must remove their shoes and cover their heads (headscarves are provided at the entrance) before entering the prayer hall."
    },
    {
      q: "Is there a cost for the Langar (community meal)?",
      a: "No, the Langar is served completely free of charge to all visitors. It is funded by voluntary donations from the community."
    },
    {
      q: "Can I take photographs?",
      a: "Photography is generally allowed but should be done respectfully and sparingly, especially inside the prayer hall during services. Please avoid flash photography."
    }
  ];

  return (
    <ContentPage title="Frequently Asked Questions" imageSrc="/golden_temple.png">
      <h2 style={{ color: '#d4af37', textTransform: 'uppercase', letterSpacing: '1px' }}>Your Questions Answered</h2>
      <p style={{ marginBottom: '30px' }}>
        Everything you need to know before your first visit or to learn more about our practices.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '20px' }}>
        {faqs.map((faq, index) => (
          <div key={index} style={{ padding: '20px', border: '1px solid #d4af37', borderRadius: '8px', background: '#fff' }}>
            <h4 style={{ margin: '0 0 10px 0', color: '#111', fontSize: '1.2rem' }}>{faq.q}</h4>
            <p style={{ margin: 0, color: '#444' }}>{faq.a}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '50px', textAlign: 'center' }}>
        <h3>Still have questions?</h3>
        <p>Feel free to reach out — we're always happy to help.</p>
        <button className="btn" style={{ marginTop: '10px' }}>Contact Us</button>
      </div>
    </ContentPage>
  );
};

export default FAQ;
