import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">About Me</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card-custom" data-aos="fade-up" data-aos-delay="100">
              <div className="row align-items-center">
                <div className="col-md-4 text-center mb-4 mb-md-0">
                  <div 
                    style={{
                      width: '200px',
                      height: '200px',
                      background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
                      borderRadius: '50%',
                      margin: '0 auto',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '4rem'
                    }}
                  >
                    <i className="fas fa-user"></i>
                  </div>
                </div>
                <div className="col-md-8">
                  <h3 className="mb-3">Gaurav Kumar</h3>
                  <p className="mb-3">
                    Motivated fresher with interest in IT infrastructure and cybersecurity. 
                    Proficient in AWS, automation, and user training. Quick learner and problem solver.
                  </p>
                  
                  <div className="contact-info">
                    <p>
                      <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                      <strong>Location:</strong> Dombivli, Maharashtra
                    </p>
                    <p>
                      <i className="fas fa-envelope me-2 text-primary"></i>
                      <strong>Email:</strong> gaurav9162212287@gmail.com
                    </p>
                    <p>
                      <i className="fab fa-linkedin me-2 text-primary"></i>
                      <strong>LinkedIn:</strong> 
                      <a 
                        href="https://www.linkedin.com/in/gauravkumar-aws" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="ms-1"
                      >
                        www.linkedin.com/in/gauravkumar-aws
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
