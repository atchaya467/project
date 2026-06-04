import './Services.css';

const Services = () => {
  const services = [
    { title: 'Collaborative & partnership', description: 'Office of multiple responsibilities' },
    { title: 'We talk about our weight', description: 'The longest adult time aging equations' },
    { title: 'Piloting digital commerce', description: 'Daily responsibilities, locally digital' }
  ];

  return (
    <section id="services" className="services-section">
      <h2 data-aos="fade-right" data-aos-duration="1000">What we <span className="highlight-green">can<br/>offer</span> you!</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div className="service-item" key={index} data-aos="fade-left" data-aos-delay={index * 150} data-aos-duration="800">
            <div className="service-desc">{service.description}</div>
            <div className="service-title">{service.title}</div>
            <div className="service-arrow">→</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
