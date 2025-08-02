import React from 'react';

const HeroSection: React.FC = () => {
  const handleResumeDownload = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    // Download the actual resume file
    const link = document.createElement('a');
    link.href = '/Gaurav_Kumar_Resume.pdf';
    link.download = 'Gaurav_Kumar_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-8" data-aos="fade-up">
            <div className="hero-content">
              <h1>Hi, I'm Gaurav — Cloud & Security Enthusiast</h1>
              <p className="lead">AWS Cloud Practitioner | Tech-Savvy Fresher | Security-Aware Developer</p>
              <div className="hero-buttons">
                <a 
                  href="#" 
                  className="btn-custom btn-primary-custom"
                  onClick={handleResumeDownload}
                >
                  <i className="fas fa-download me-2"></i>Download Resume
                </a>
                <a 
                  href="https://www.linkedin.com/in/gauravkumar-aws" 
                  className="btn-custom btn-outline-custom" 
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin-in me-2"></i>Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
