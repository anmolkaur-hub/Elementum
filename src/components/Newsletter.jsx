import React, { useState } from 'react';
import '../styles/Newsletter.css';

const footerLinks = {
  Company: ['Home', 'Studio', 'Service', 'Blog'],
  'Terms & Policies': ['Privacy Policy', 'Terms & Conditions', 'Explore', 'Accessibility'],
  'Follow Us': ['Instagram', 'LinkedIn', 'Youtube', 'Twitter'],
};

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="newsletter">
      <div className="newsletter__inner">
        {/* Decorative shapes */}
        <div className="newsletter__deco newsletter__deco--square" />
        <div className="newsletter__deco newsletter__deco--arrow" />

        <div className="newsletter__content">
          <h2 className="newsletter__title">
            Subscribe to
            <br />our newsletter
          </h2>
          <p className="newsletter__sub">
            To make your stay special and even more memorable
          </p>

          {submitted ? (
            <div className="newsletter__success">
              ✓ You're subscribed! Thanks for joining us.
            </div>
          ) : (
            <form className="newsletter__form" onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="newsletter__input"
                required
              />
              <button type="submit" className="newsletter__btn">
                Subscribe Now
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer__inner">
          <div className="footer__brand">
            <h3 className="footer__logo">Elementum</h3>
            <address className="footer__address">
              1458w Fulton ste. STE<br />
              22 Chicago IL 63845
            </address>
            <p className="footer__phone">023 456789000</p>
            <a href="mailto:info@elementum.com" className="footer__email">
              info@elementum.com
            </a>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="footer__col">
              <h4 className="footer__heading">{heading}</h4>
              <ul className="footer__list">
                {links.map(link => (
                  <li key={link}>
                    <a href="#" className="footer__link">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__col">
            <h4 className="footer__heading">Terms & Policies</h4>
            <ul className="footer__list">
              {['Privacy Policy', 'Terms & Conditions'].map(l => (
                <li key={l}><a href="#" className="footer__link">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Elementum. All rights reserved.</p>
        </div>
      </footer>
    </section>
  );
};

export default Newsletter;
