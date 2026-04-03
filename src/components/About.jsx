import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section className="about">
      <div className="about__inner">
        <div className="about__left">
         
          <div className="about__tri about__tri--red" />
          <div className="about__tri about__tri--red2" />

          <div className="about__img-wrap">
            <img
              src="https://images.unsplash.com/photo-1600880292089-90a7e086ee0c?w=500&q=80"
              alt="Team working"
              className="about__img"
            />
           
            
          </div>
        </div>

        <div className="about__right">
          <h2 className="about__title">
            <span className="about__title-italic">Tomorrow</span> should{' '}
            <br />be better than today
          </h2>

          <p className="about__body">
            We are a team of strategists, designers, communicators, researchers.
            Together, we believe that progress only happens when you refuse to play things safe.
          </p>

          <a href="#" className="about__link">
            Read more <span className="about__link-line" />
          </a>

          <div className="about__bottom-section">
            <div className="about__work-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&q=80"
                alt="Collaboration"
                className="about__work-img"
              />
            </div>
            <div className="about__progress">
              <h3 className="about__progress-title">
                See how we can <br />help you progress
              </h3>
              <p className="about__progress-body">
                We add a layer of fearless insights and action that allows
                change makers to accelerate their progress in areas such as
                brand, design, digital, comms and social research.
              </p>
              <a href="#" className="about__link">
                Read more <span className="about__link-line" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
