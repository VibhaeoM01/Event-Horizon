import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing with email:', email);
    setEmail('');
  };

  return (
    <footer className="footer">
      <div className="container" style={{ height: '150px' }}>
        <div className="footer-content">
          <div className="subscribe-section">
            <h2>Subscribe to our newsletter</h2>
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <div className="inps">
                <input 
                  type="email" 
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
