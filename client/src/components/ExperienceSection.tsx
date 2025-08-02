import React from 'react';

const ExperienceSection: React.FC = () => {
  const experiences = [
    {
      title: 'AWS Cloud Practitioner Intern',
      company: 'Magic Bus',
      period: 'May 2025 – Present',
      description: 'Working on cloud infrastructure projects and gaining hands-on experience with AWS services.'
    },
    {
      title: 'Cyber Warrior Secretary',
      company: 'Quick Heal',
      period: 'Jul 2024 – Oct 2024',
      description: 'Led cybersecurity initiatives and coordinated security awareness programs.'
    },
    {
      title: 'Cyber Warrior Intern',
      company: 'Quick Heal',
      period: 'Oct 2023 – Dec 2023',
      description: 'Participated in cybersecurity research and threat analysis activities.'
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Experience</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="timeline">
              {experiences.map((experience, index) => (
                <div className="timeline-item" key={index} data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                  <div className="card-custom">
                    <h4>{experience.title}</h4>
                    <h5 className="text-primary">{experience.company}</h5>
                    <p className="text-muted mb-2">
                      <i className="fas fa-calendar me-2"></i>
                      {experience.period}
                    </p>
                    <p>{experience.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
