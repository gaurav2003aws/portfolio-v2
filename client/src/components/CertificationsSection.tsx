import React from 'react';

const CertificationsSection: React.FC = () => {
  const certifications = [
    {
      title: 'AWS Cloud Practitioner',
      date: 'Jul 2025',
      icon: 'fab fa-aws',
      iconColor: 'text-warning',
      description: 'Foundational understanding of AWS Cloud services and best practices.'
    },
    {
      title: 'DevOps with AWS',
      date: 'Infosys Springboard',
      icon: 'fas fa-cogs',
      iconColor: 'text-primary',
      description: 'Comprehensive DevOps practices and AWS deployment strategies.'
    },
    {
      title: 'Career Essentials in AI & System Admin',
      date: 'Microsoft + LinkedIn',
      icon: 'fas fa-robot',
      iconColor: 'text-success',
      description: 'AI fundamentals and system administration best practices.'
    }
  ];

  return (
    <section id="certifications" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Certifications</h2>
        <div className="row">
          {certifications.map((cert, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={cert.title}>
              <div className="card-custom text-center" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <i className={`${cert.icon} ${cert.iconColor} mb-3`} style={{ fontSize: '3rem' }}></i>
                <h4>{cert.title}</h4>
                <p className="text-muted">{cert.date}</p>
                <p>{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
