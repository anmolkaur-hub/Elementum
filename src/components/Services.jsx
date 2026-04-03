import React, { useState } from 'react';
import '../styles/Services.css';

const services = [
  {
    category: 'Office of multiple interest content',
    title: 'Collaborative & partnership',
  },
  {
    category: 'The hanger US Air force digital experimental',
    title: 'We talk about our weight',
  },
  {
    category: 'Delta faucet content, social, digital',
    title: 'Piloting digital confidence',
  },
];

const Services = () => {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="services">
      <div className="services__inner">
        <div className="services__header">
          <h2 className="services__title">
            What we <span className="services__title-highlight">can</span>
            <br />offer you!
          </h2>
          {/* Decorative blob */}
          <div className="services__deco" />
        </div>

        <div className="services__list">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`services__item ${hovered === i ? 'services__item--hovered' : ''}`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <span className="services__category">{svc.category}</span>
              <span className="services__name">{svc.title}</span>
              <span className="services__arrow">→</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
