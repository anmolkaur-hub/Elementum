import React from 'react';
import '../styles/Hero.css';

const avatars = [
  { id: 10, x: 0, y: 0, size: 80 },
  { id: 20, x: 0, y: 0, size: 90 },
  { id: 30, x: 0, y: 0, size: 75 },
  { id: 40, x: 0, y: 0, size: 85 },
  { id: 50, x: 0, y: 0, size: 80 },
  { id: 60, x: 0, y: 0, size: 90 },
  { id: 70, x: 0, y: 0, size: 75 },
];

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero__blob hero__blob--pink" />
      <div className="hero__blob hero__blob--purple" />

      <div className="hero__content">
        <h1 className="hero__title">
          The <span className="hero__mark hero__mark--underline">thinkers</span> and{' '}
          <br className="hero__br" />
          doers were <span className="hero__mark hero__mark--highlight">changing</span>{' '}
          <br className="hero__br" />
          the <span className="hero__mark hero__mark--box">status</span> Quo with
        </h1>

        <p className="hero__sub">
          We are a team of strategists, designers, communicators, researchers.
          Together, we believe progress only happens when you refuse to play things safe.
        </p>

        <div className="hero__avatars">
          {avatars.map((a, i) => (
            <div
              key={a.id}
              className="hero__avatar-wrap"
              style={{ animationDelay: `${0.4 + i * 0.08}s` }}
            >
              <img
                src={`https://i.pravatar.cc/120?img=${a.id}`}
                alt={`Team member ${i + 1}`}
                className="hero__avatar"
              />
             
            </div>

          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
