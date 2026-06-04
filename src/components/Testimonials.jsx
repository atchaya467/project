import './Testimonials.css';

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section">
      <div className="testimonials-header" data-aos="fade-down" data-aos-duration="1000">
        <h2><span className="highlight-green">What</span> our customer<br/>says About Us</h2>
      </div>
      <div className="testimonials-content">
        <div className="quote-box" data-aos="zoom-in" data-aos-duration="1200">
          <span className="quote-icon open">“</span>
          <p>
            Demola Unbound is a breath of fresh air in today's rapid moving. 
            Before and after everything you do to make an impact, with multiple starting 
            points. They are our creative agency that helps businesses like ours to grow and scale.
            The surprising level of which they are prepared is obviously so rare and reliable.
          </p>
          <span className="quote-icon close">”</span>
        </div>
        
        {/* Avatars perfectly positioned */}
        <img src="/avatar1.png" alt="Customer" className="test-av av-t1" data-aos="zoom-in" data-aos-delay="200" />
        <img src="/avatar2.png" alt="Customer" className="test-av av-t2" data-aos="zoom-in" data-aos-delay="300" />
        <img src="/avatar3.png" alt="Customer" className="test-av av-t3" data-aos="zoom-in" data-aos-delay="400" />
        <img src="/avatar1.png" alt="Customer" className="test-av av-t4" data-aos="zoom-in" data-aos-delay="500" />
        <img src="/avatar2.png" alt="Customer" className="test-av av-t5" data-aos="zoom-in" data-aos-delay="600" />
        <img src="/avatar3.png" alt="Customer" className="test-av av-t6" data-aos="zoom-in" data-aos-delay="700" />
        <img src="/avatar1.png" alt="Customer" className="test-av av-t7" data-aos="zoom-in" data-aos-delay="800" />
      </div>
    </section>
  );
};

export default Testimonials;
