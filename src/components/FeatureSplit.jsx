import './FeatureSplit.css';

const FeatureSplit = () => {
  return (
    <section id="about" className="features-section">
      {/* Decorative connecting line SVG approximation */}
      <svg className="connecting-line" viewBox="0 0 1000 500" preserveAspectRatio="none">
        <path d="M 200 200 C 400 300, 600 100, 800 200" stroke="#ff8a65" strokeWidth="2" fill="transparent" />
      </svg>

      <div className="feature-row">
        <div className="feature-text" data-aos="fade-right" data-aos-duration="1000">
          <h2>Tomorrow should<br/>be better than <span className="highlight-green">today</span></h2>
          <p>Because there is always a way, there is always an opportunity to innovate, we have a clear goal: to be a business that has value to share to the people.</p>
          <a href="#" className="read-more">Read more</a>
        </div>
        <div className="feature-image" data-aos="fade-left" data-aos-duration="1000">
          <div className="image-wrapper circle-1">
            <img src="/feature1.png" alt="Feature 1" />
            <div className="shape yellow-square-top" data-aos="rotate" data-aos-delay="400"></div>
          </div>
        </div>
      </div>

      <div className="feature-row reverse">
        <div className="feature-text" data-aos="fade-left" data-aos-duration="1000">
          <h2><span className="highlight-green">See</span> how we<br/>help you progress</h2>
          <p>We believe in the limitless potential of technology and we want to share this with our clients. Let us help you to reach your goals.</p>
          <a href="#" className="read-more">Read more</a>
        </div>
        <div className="feature-image" data-aos="fade-right" data-aos-duration="1000">
          <div className="image-wrapper circle-2">
            <img src="/feature2.png" alt="Feature 2" />
            <div className="shape red-triangle-left" data-aos="flip-right" data-aos-delay="400"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSplit;
