import React from 'react';

const SkillsSection: React.FC = () => {
  const skillCategories = [
    {
      title: 'Cloud',
      icon: 'fas fa-cloud',
      skills: ['EC2', 'S3', 'Lambda', 'Route 53', 'IAM']
    },
    {
      title: 'Programming',
      icon: 'fas fa-code',
      skills: ['Python', 'Flask', 'HTML', 'CSS', 'Bootstrap']
    },
    {
      title: 'Databases',
      icon: 'fas fa-database',
      skills: ['MySQL', 'DynamoDB']
    },
    {
      title: 'Tools & Soft Skills',
      icon: 'fas fa-tools',
      skills: ['GitHub', 'Ubuntu', 'Windows', 'Active Directory', 'Leadership', 'Public Speaking', 'Communication']
    }
  ];

  return (
    <section id="skills" className="section" style={{ background: 'var(--current-card)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Skills & Technologies</h2>
        <div className="row">
          {skillCategories.map((category, index) => (
            <div className="col-lg-3 col-md-6 mb-4" key={category.title}>
              <div className="skill-category" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <h4>
                  <i className={`${category.icon} me-2`}></i>
                  {category.title}
                </h4>
                <div className="skills-list">
                  {category.skills.map((skill) => (
                    <span className="skill-item" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
