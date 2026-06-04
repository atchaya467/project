import './Footer.css';

const Footer = () => {
  return (
    <footer id="contact" className="footer-section">
      <div className="newsletter-box" data-aos="fade-up" data-aos-duration="1000">
        <h2>Subscribe to<br/>our newsletter</h2>
        <p>To acquire the latest updates and research</p>
        <form className="subscribe-form" onSubmit={e => e.preventDefault()}>
          <input type="email" placeholder="Email Address" required />
          <button type="submit">Subscribe Now</button>
        </form>
        <div className="shape purple-half-circle" data-aos="slide-left" data-aos-delay="300"></div>
      </div>

      <div className="footer-links" data-aos="fade-up" data-aos-delay="200" data-aos-duration="1000">
        <div className="link-column">
          <h3>Company</h3>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#">Blog</a>
        </div>
        <div className="link-column">
          <h3>Terms of policies</h3>
          <a href="#">Privacy policy</a>
          <a href="#">Terms of condition</a>
          <a href="#">Security</a>
          <a href="#">Data & API</a>
        </div>
        <div className="link-column">
          <h3>Follow us</h3>
          <a href="#">LinkedIn</a>
          <a href="#">Twitter</a>
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
        </div>
        <div className="link-column">
          <h3>Demola Unbound</h3>
          <p>1280 Road, NW, Suite 100<br/>San Francisco, CA 94109</p>
          <p>hello@demola.com</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>© 2024 Demola Unbound. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
