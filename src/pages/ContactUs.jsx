import React, { useState } from 'react';
import ContentPage from '../components/ContentPage';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for contacting us. We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <ContentPage title="Contact Us" imageSrc="/golden_temple.png">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        <div style={{ flex: '1', minWidth: '300px' }}>
          <h2>Get in Touch</h2>
          <p>If you have any questions or would like to know more about our services, please contact us.</p>
          
          <h3 style={{ marginTop: '20px' }}>Address</h3>
          <p>
            Shri Guru Tegh Bahadur Gurdwara<br />
            32 St. Andrews Drive<br />
            Pollokshields, Glasgow<br />
            G41 5SG, United Kingdom
          </p>

          <h3 style={{ marginTop: '20px' }}>Email</h3>
          <p>info@glasgowgurdwara.org</p>

          <h3 style={{ marginTop: '20px' }}>Telephone</h3>
          <p>0141 423 8288</p>
        </div>

        <div style={{ flex: '1', minWidth: '300px' }}>
          <h2>Send a Message</h2>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <input 
              type="text" 
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name" 
              required
              style={{ padding: '10px', paddingLeft: '15px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}
            />
            <input 
              type="email" 
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email" 
              required
              style={{ padding: '10px', paddingLeft: '15px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}
            />
            <textarea 
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message" 
              rows="5"
              required
              style={{ padding: '10px', paddingLeft: '15px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit', resize: 'vertical' }}
            ></textarea>
            <button type="submit" className="btn">Send Message</button>
          </form>
        </div>
      </div>
    </ContentPage>
  );
};

export default ContactUs;
