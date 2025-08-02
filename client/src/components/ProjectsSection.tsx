import React from 'react';

const ProjectsSection: React.FC = () => {
  const projects = [
    {
      title: 'Magic Secure Toolkit',
      icon: 'fas fa-shield-alt',
      iconColor: 'text-primary',
      description: 'Web application designed to validate suspicious URLs, IP addresses, DNS records, and emails for security threats.',
      technologies: ['Python', 'Flask', 'Security APIs'],
      demoLink: '#',
      githubLink: '#'
    },
    {
      title: 'Blood Bank Management System',
      icon: 'fas fa-tint',
      iconColor: 'text-danger',
      description: 'Django-based final year project for managing blood donations, inventory tracking, and blood requests efficiently.',
      technologies: ['Django', 'Python', 'MySQL', 'Bootstrap'],
      demoLink: '#',
      githubLink: '#'
    }
  ];

  const handleProjectClick = (e: React.MouseEvent<HTMLAnchorElement>, type: string) => {
    e.preventDefault();
    alert(`${type} link would open here. Please provide actual project links.`);
  };

  return (
    <section id="projects" className="section" style={{ background: 'var(--current-card)' }}>
      <div className="container">
        <h2 className="section-title" data-aos="fade-up">Projects</h2>
        <div className="row">
          {projects.map((project, index) => (
            <div className="col-lg-6 mb-4" key={project.title}>
              <div className="project-card" data-aos="fade-up" data-aos-delay={`${(index + 1) * 100}`}>
                <div className="card-body">
                  <div className="d-flex align-items-center mb-3">
                    <i className={`${project.icon} ${project.iconColor} me-3`} style={{ fontSize: '2rem' }}></i>
                    <h4 className="mb-0">{project.title}</h4>
                  </div>
                  <p className="mb-3">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span className="skill-item" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-3">
                    <a 
                      href={project.demoLink} 
                      className="btn btn-primary btn-sm me-2"
                      onClick={(e) => handleProjectClick(e, 'Live Demo')}
                    >
                      <i className="fas fa-external-link-alt me-1"></i>Live Demo
                    </a>
                    <a 
                      href={project.githubLink} 
                      className="btn btn-outline-primary btn-sm"
                      onClick={(e) => handleProjectClick(e, 'GitHub')}
                    >
                      <i className="fab fa-github me-1"></i>GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
