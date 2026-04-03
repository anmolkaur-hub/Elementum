import React, { useState } from 'react';
import '../styles/Testimonials.css';

const testimonials = [
  {
    text: "Elementum delivered the site within the timeline as requested. In the end, the client found a 50% increase in traffic within days since its launch. They also had an impressive ability to use technologies that the company hadn't used, which have also proved to be easy to use and reliable.",
    name: 'Alex Morgan',
    role: 'CEO, BrandForge',
    img: 22,
  },
  {
    text: "Working with Elementum was a genuine pleasure. Their strategic thinking elevated our brand beyond what we imagined. The results spoke for themselves — leads doubled within the first month.",
    name: 'Sarah Kim',
    role: 'Head of Growth, NovaTech',
    img: 45,
  },
];

const scattered = [
  { img: 11, cls: 'tl' },
  { img: 32, cls: 'tr1' },
  { img: 55, cls: 'tr2' },
  { img: 67, cls: 'ml' },
  { img: 78, cls: 'br1' },
  { img: 89, cls: 'br2' },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="testimonials">
      <div className="testimonials__inner">
        <h2 className="testimonials__title">
          What our customer
          <br />
          says <span className="testimonials__title-underline">About Us</span>
        </h2>

        <div className="testimonials__stage">
          {/* Scattered avatars */}
          {scattered.map((a, i) => (
            <div key={i} className={`testimonials__scatter testimonials__scatter--${a.cls}`}>
              <img
                src={`https://i.pravatar.cc/80?img=${a.img}`}
                alt=""
                className="testimonials__scatter-img"
              />
            </div>
          ))}

          {/* Testimonial card */}
          <div className="testimonials__card">
            <span className="testimonials__quote testimonials__quote--open">"</span>
            <p className="testimonials__text">{testimonials[active].text}</p>
            <span className="testimonials__quote testimonials__quote--close">"</span>
            <div className="testimonials__author">
              <img
                src={`https://i.pravatar.cc/60?img=${testimonials[active].img}`}
                alt={testimonials[active].name}
                className="testimonials__author-img"
              />
              <div>
                <strong>{testimonials[active].name}</strong>
                <p>{testimonials[active].role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`testimonials__dot ${active === i ? 'testimonials__dot--active' : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
