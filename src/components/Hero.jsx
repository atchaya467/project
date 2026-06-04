import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <h1 data-aos="fade-up" data-aos-duration="1000">
          The visionaries, <br/>
          innovators are shaping<br/>
          the <span className="highlight-green">future</span>
        </h1>
        <p data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
          We are a creative agency that believes in creating better designs<br/>
          and applications to help you progress when you need to thrive.
        </p>
      </div>
      <div className="hero-graphics" data-aos="zoom-in" data-aos-delay="400" data-aos-duration="1200">
        <div className="wavy-line-left"></div>
        
        <img src="/avatar1.png" alt="Avatar" className="avatar av-1" />
        <img src="/avatar2.png" alt="Avatar" className="avatar av-2" />
        <img src="/avatar3.png" alt="Avatar" className="avatar av-3" />
        <img src="/avatar1.png" alt="Avatar" className="avatar av-4" />
        <img src="/avatar2.png" alt="Avatar" className="avatar av-5" />
        <img src="/avatar3.png" alt="Avatar" className="avatar av-6" />
        
        {/* Yellow square border for one of the avatars */}
        <div className="yellow-box"></div>
      </div>
    </section>
  );
};
export default Hero;
