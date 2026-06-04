import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo" data-aos="fade-down" data-aos-duration="800">Demola</div>
      <nav className="nav">
        <a href="#home" data-aos="fade-down" data-aos-delay="100">Home</a>
        <a href="#about" data-aos="fade-down" data-aos-delay="200">About</a>
        <a href="#services" data-aos="fade-down" data-aos-delay="300">Services</a>
        <a href="#pricing" data-aos="fade-down" data-aos-delay="400">Pricing</a>
        <a href="#blog" data-aos="fade-down" data-aos-delay="500">Blog</a>
        <a href="#contact" data-aos="fade-down" data-aos-delay="600">Contact Us</a>
      </nav>
      <a href="#contact" className="get-in-touch-btn" data-aos="fade-down" data-aos-delay="700">Get in touch</a>
    </header>
  );
};
export default Header;
