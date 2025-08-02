import React from 'react';

const EducationSection: React.FC = () => {
  const education = [
    {
      degree: 'Bachelor of Science in Information Technology',
      institution: 'Pragati College',
      period: '2022 – 2025',
      grade: 'CGPA: 9.45'
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'GR Patil College',
      period: '2022',
      grade: 'Percentage: 67%'
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Gyan Vikas High School',
      period: '2020',
      grade: 'Percentage: 78%'
    }
  ];

  return (
    <section id="education" className="section" style={{ background: 'var(--current-card)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Education</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="timeline">
              {education.map((edu, index) => (
                <div className="timeline-item" key={index} data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                  <div className="card-custom">
                    <h4>{edu.degree}</h4>
                    <h5 className="text-primary">{edu.institution}</h5>
                    <p className="text-muted mb-2">
                      <i className="fas fa-calendar me-2"></i>
                      {edu.period}
                    </p>
                    <p>
                      <strong>{edu.grade.split(':')[0]}:</strong> 
                      <span className="code-font text-success ms-1">
                        {edu.grade.split(':')[1]}
                      </span>
                    </p>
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

export default EducationSection;
